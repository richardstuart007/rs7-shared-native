//==============================================================================================
//  1) DESCRIPTION
//    buildSqlQuery — builds the FROM and WHERE part shared by fetchFiltered and fetchTotalRows
//
//    Parameters:
//      table   — table name
//      joins   — optional LEFT JOINs to add
//      filters — WHERE filters; LIKE/NOT LIKE look for the value anywhere in the column. The
//                other operators work as in buildWhereClause
//
//    Returns:
//      fromWhere   — 'FROM table', with any LEFT JOINs, and ' WHERE ...' if there are filters
//      queryValues — the values for each placeholder, in order
//
//  2) NOTES
//    rs7-shared lower-cases both sides of a LIKE. SQLite's LIKE ignores case (A-Z) already.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's buildSqlQuery, on buildWhereClause and without joins
//    2026-12-31 — joins added
//==============================================================================================

import type { Filter, JoinParams } from '../../structures'
import { buildWhereClause } from '../buildWhereClause'

export function buildSqlQuery({
  table,
  joins = [],
  filters
}: {
  table: string
  joins?: JoinParams[]
  filters: Filter[]
}): {
  fromWhere: string
  queryValues: (string | number)[]
} {
  const joinSql = joins
    .map(({ table: joinTable, on }) => ` LEFT JOIN ${joinTable} ON ${on}`)
    .join('')
  const from = `FROM ${table}${joinSql}`
  if (filters.length === 0) return { fromWhere: from, queryValues: [] }

  const whereColumnValuePairs = filters.map(filter => {
    const isLike = filter.operator === 'LIKE' || filter.operator === 'NOT LIKE'
    const value = isLike ? `%${filter.value}%` : filter.value
    return { ...filter, value }
  })
  const { whereClause, values } = buildWhereClause(whereColumnValuePairs)
  return { fromWhere: `${from} WHERE ${whereClause}`, queryValues: values }
}

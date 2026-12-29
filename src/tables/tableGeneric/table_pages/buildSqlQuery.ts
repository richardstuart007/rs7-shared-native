//==============================================================================================
//  1) DESCRIPTION
//    buildSqlQuery — builds the FROM and WHERE part shared by fetchFiltered and fetchTotalRows
//
//    Parameters:
//      table   — table name
//      filters — WHERE filters; LIKE/NOT LIKE look for the value anywhere in the column. The
//                other operators work as in buildWhereClause
//
//    Returns:
//      fromWhere   — 'FROM table', with ' WHERE ...' if there are filters
//      queryValues — the values for each placeholder, in order
//
//  2) NOTES
//    rs7-shared lower-cases both sides of a LIKE. SQLite's LIKE ignores case (A-Z) already.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's buildSqlQuery, on buildWhereClause and without joins
//==============================================================================================

import type { Filter } from '../../structures'
import { buildWhereClause } from '../buildWhereClause'

export function buildSqlQuery({ table, filters }: { table: string; filters: Filter[] }): {
  fromWhere: string
  queryValues: (string | number)[]
} {
  if (filters.length === 0) return { fromWhere: `FROM ${table}`, queryValues: [] }

  const whereColumnValuePairs = filters.map(filter => {
    const isLike = filter.operator === 'LIKE' || filter.operator === 'NOT LIKE'
    const value = isLike ? `%${filter.value}%` : filter.value
    return { ...filter, value }
  })
  const { whereClause, values } = buildWhereClause(whereColumnValuePairs)
  return { fromWhere: `FROM ${table} WHERE ${whereClause}`, queryValues: values }
}

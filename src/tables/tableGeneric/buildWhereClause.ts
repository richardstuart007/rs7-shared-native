//==============================================================================================
//  1) DESCRIPTION
//    buildWhereClause — builds the conditions of a WHERE clause (joined with AND) and their
//    placeholder values. Shared by buildSql_Placeholders, table_count, table_check and
//    table_delete.
//
//    Parameters:
//      whereColumnValuePairs — the conditions (column/value/operator triples; operator
//                              defaults to '='); IN/NOT IN/ARRAY_OVERLAP expect an array
//                              value; IS NULL/IS NOT NULL ignore the value
//
//    Returns:
//      whereClause — the conditions, without the WHERE keyword; '' if there are none
//      values      — the values for each placeholder, in order, numbered from $1
//
//  2) NOTES
//    Throws if an operator that needs an array is given something else.
//    An empty IN list matches no rows (FALSE) and an empty NOT IN list every row (TRUE),
//    because "IN ()" is invalid SQL.
//    '=' or '<>' with a null value is passed through and matches nothing, as in standard
//    SQL — use IS NULL/IS NOT NULL.
//    LIKE ignores upper/lower case (A-Z) in SQLite; in Postgres case matters.
//    ARRAY_OVERLAP is for a column holding an array, saved as JSON text by table_write.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from rs7-shared's buildWhereClause
//==============================================================================================

import type { ColumnValuePair } from '../structures'

export function buildWhereClause(whereColumnValuePairs: ColumnValuePair[]): {
  whereClause: string
  values: (string | number)[]
} {
  const values: (string | number)[] = []

  const conditions = whereColumnValuePairs.map(({ column, value, operator = '=' }) => {
    if (operator === 'IS NULL' || operator === 'IS NOT NULL') {
      return `${column} ${operator}`
    }

    if (operator === 'IN' || operator === 'NOT IN' || operator === 'ARRAY_OVERLAP') {
      if (!Array.isArray(value)) throw new Error(`Value for ${operator} must be an array`)
      const placeholders = value.map((_, index) => `$${values.length + index + 1}`).join(', ')
      values.push(...value)
      //
      //  The column holds an array as JSON text: true if any item is in the list
      //
      if (operator === 'ARRAY_OVERLAP') {
        return `EXISTS (SELECT 1 FROM json_each(${column}) WHERE json_each.value IN (${placeholders}))`
      }
      //
      //  Empty list: "IN ()" is invalid SQL, so use its logical result
      //
      if (value.length === 0) {
        const emptyListCondition = operator === 'IN' ? 'FALSE' : 'TRUE'
        return emptyListCondition
      }
      return `${column} ${operator} (${placeholders})`
    }

    values.push(value as string | number)
    return `${column} ${operator} $${values.length}`
  })

  const whereClause = conditions.join(' AND ')
  return { whereClause, values }
}

//==============================================================================================
//  1) DESCRIPTION
//    buildSql_Readable — substitutes $1/$2/... placeholders in sqlQuery with their literal
//    values, for display/logging only (not for execution)
//
//    Parameters:
//      sqlQuery — a parameterized SQL string using $1, $2, ... placeholders
//      values   — the values corresponding to each placeholder, in order
//
//    Returns:
//      sqlQuery with every placeholder replaced by its literal (quoted strings, NULL for
//      null, bare String(value) otherwise)
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from rs7-shared's buildSql_Readable
//==============================================================================================

export function buildSql_Readable(sqlQuery: string, values: any[]): string {
  //
  //  One pass over the original SQL, so text inside a substituted value is never scanned
  //
  const readableSql = sqlQuery.replace(/\$(\d+)/g, (placeholder, digits) => {
    const index = Number(digits) - 1
    if (index < 0 || index >= values.length) return placeholder
    const value = values[index]
    const literal =
      value === null
        ? 'NULL'
        : typeof value === 'string'
          ? `'${value.replace(/'/g, "''")}'`
          : String(value)
    return literal
  })
  return readableSql
}

//==============================================================================================
//  1) DESCRIPTION
//    table_write — INSERTs one row, and logs the outcome
//
//    Parameters:
//      table            — table name
//      columnValuePairs — the columns/values to insert
//      conflictColumn   — when supplied, adds ON CONFLICT (column) DO NOTHING
//      caller           — logging caller identity
//      noLog            — suppresses the query-level trace log; defaults to false
//      skipCache        — accepted for rs7-shared's callers; does nothing
//      level, severity  — logging level/severity; default 1/'I'
//
//    Returns:
//      a TableResult<any[]> — the inserted row(s) (via RETURNING *), or an error message
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from rs7-shared's table_write
//==============================================================================================

import { sql } from '../db'
import { write_logging } from './write_logging'
import type { WriteColumnValuePair, TableResult } from '../structures'
import { buildSql_Readable } from './buildSql_Readable'
//
// Define the props interface for the insert function
//
type Props = {
  caller: string
  table: string
  columnValuePairs: WriteColumnValuePair[]
  conflictColumn?: string
  noLog?: boolean
  skipCache?: boolean
  level?: number
  severity?: string
}

export async function table_write({
  table,
  columnValuePairs,
  conflictColumn,
  caller,
  noLog = false,
  level = 1,
  severity = 'I'
}: Props): Promise<TableResult<any[]>> {
  const functionName = 'table_write'
  //
  // Prepare the columns and parameterized placeholders for the INSERT statement
  //
  const columns = columnValuePairs.map(({ column }) => column).join(', ')
  const values = columnValuePairs.map(({ value }) => value)
  const placeholders = columnValuePairs.map((_, index) => `$${index + 1}`).join(', ')
  //
  // Build the SQL query — append ON CONFLICT DO NOTHING when conflictColumn is provided
  //
  const conflict = conflictColumn ? ` ON CONFLICT (${conflictColumn}) DO NOTHING` : ''
  const sqlQuery = `INSERT INTO ${table} (${columns}) VALUES (${placeholders})${conflict} RETURNING *`
  //
  // Run the query
  //
  try {
    //
    //  Execute the sql
    //
    const db = await sql()
    const data = await db.query({
      query: sqlQuery,
      params: values,
      functionName: functionName,
      caller: caller,
      noLog,
      table,
      level,
      isupdate: true,
      severity
    })
    //
    // Trace log — always fires, gating lives inside write_logging
    //
    write_logging({
      lg_caller: caller,
      lg_functionname: functionName,
      lg_msg: `Table(${table}) INSERT succeeded, ${data.rows.length} row(s)`,
      lg_severity: severity,
      lg_table: table,
      lg_level: level,
      lg_isupdate: true,
      lg_sql_raw: sqlQuery,
      lg_sql_params: values,
      lg_sql_readable: buildSql_Readable(sqlQuery, values)
    })
    //
    // Return the inserted rows
    //
    return { ok: true, data: data.rows, error: null }
    //
    //  Errors
    //
  } catch (error) {
    const errorMessage = `Table(${table}) SQL(${sqlQuery}) FAILED`
    console.error(`${functionName}: ${errorMessage}`, error)
    write_logging({
      lg_caller: caller,
      lg_functionname: functionName,
      lg_msg: errorMessage,
      lg_severity: 'E',
      lg_table: table,
      lg_level: level,
      lg_sql_raw: sqlQuery,
      lg_sql_params: values,
      lg_sql_readable: buildSql_Readable(sqlQuery, values)
    })
    return { ok: false, data: [], error: errorMessage }
  }
}

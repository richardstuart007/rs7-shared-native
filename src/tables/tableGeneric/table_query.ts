//==============================================================================================
//  1) DESCRIPTION
//    table_query — runs a raw parameterized SQL query, with logging. Use this when the query is
//    too complex for table_fetch (e.g. multi-table JOINs with CASE WHEN expressions, subqueries,
//    etc.).
//
//    Parameters:
//      caller          — logging caller identity
//      query           — raw SQL, using $1/$2/... placeholders
//      params          — values for each placeholder, in order
//      noLog           — suppresses the query-level trace log; defaults to false
//      table           — table name, for logging only
//      level, severity — logging level/severity; default 1/'I'
//      isupdate        — marks this as a write, in the log only; defaults to false
//      skipCache       — accepted for rs7-shared's callers; does nothing
//
//    Returns:
//      a TableResult<any[]> — the result rows, or an error message
//
//  2) NOTES
//    One statement per call. The SQL is SQLite's, not Postgres's: no ILIKE, ::casts, ANY() or
//    arrays, and a computed column needs an AS name to be readable in the row.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from rs7-shared's table_query, without its cache
//==============================================================================================

import { sql } from '../db'
import type { TableResult } from '../structures'
import { buildSql_Readable } from './buildSql_Readable'
import { write_logging } from './write_logging'

export type table_query_Props = {
  caller: string
  query: string
  params?: (string | number | null | boolean)[]
  noLog?: boolean
  table?: string
  level?: number
  isupdate?: boolean
  severity?: string
  skipCache?: boolean
}

const functionName = 'table_query'

export async function table_query({
  caller,
  query,
  params = [],
  noLog = false,
  table = '',
  level = 1,
  isupdate = false,
  severity = 'I'
}: table_query_Props): Promise<TableResult<any[]>> {
  try {
    //
    // Execute the query
    //
    const db = await sql()
    const data = await db.query({
      query,
      params,
      functionName: functionName,
      caller: caller,
      noLog,
      table,
      level,
      isupdate,
      severity
    })
    //
    // Return rows
    //
    return { ok: true, data: data.rows, error: null }
    //
    // Errors
    //
  } catch (error) {
    const readableSql = buildSql_Readable(query, params)
    const errorMessage = `Table(${table || 'n/a'}) SQL(${readableSql}) FAILED`
    write_logging({
      lg_caller: caller,
      lg_functionname: functionName,
      lg_msg: errorMessage,
      lg_severity: 'E',
      lg_table: table,
      lg_level: level,
      lg_isupdate: isupdate,
      lg_sql_raw: query,
      lg_sql_params: params,
      lg_sql_readable: readableSql
    })
    return { ok: false, data: [], error: errorMessage }
  }
}

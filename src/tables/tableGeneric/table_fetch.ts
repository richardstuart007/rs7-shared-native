//==============================================================================================
//  1) DESCRIPTION
//    table_fetch — SELECTs rows from table, with optional WHERE/ORDER BY/LIMIT
//
//    Parameters:
//      table                 — table name
//      whereColumnValuePairs — optional WHERE conditions (column/value/operator triples;
//                              operator defaults to '='); IN/NOT IN/ARRAY_OVERLAP expect an array
//                              value; IS NULL/IS NOT NULL ignore the value
//      orderBy               — optional ORDER BY clause
//      distinct              — adds SELECT DISTINCT; defaults to false
//      columns               — columns to select; defaults to '*'
//      limit                 — optional LIMIT; 0 returns no rows
//      caller                — logging caller identity
//      skipCache             — accepted for rs7-shared's callers; does nothing (no cache here)
//      noLog                 — suppresses the query-level trace log; defaults to false
//      level, severity       — logging level/severity; default 1/'I'
//
//    Returns:
//      a TableResult<any[]> — the matching rows, or an error message
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from rs7-shared's table_fetch, without its cache
//==============================================================================================

import { sql } from '../db'
import type { ColumnValuePair, TableResult } from '../structures'
import { buildSql_Placeholders } from './buildSql_Placeholders'
import { buildSql_Readable } from './buildSql_Readable'
import { write_logging } from './write_logging'

export type table_fetch_Props = {
  caller: string
  table: string
  whereColumnValuePairs?: ColumnValuePair[]
  orderBy?: string
  distinct?: boolean
  columns?: string[]
  limit?: number
  skipCache?: boolean
  noLog?: boolean
  level?: number
  severity?: string
}

const functionName = 'table_fetch'

export async function table_fetch({
  caller,
  table,
  whereColumnValuePairs,
  orderBy,
  distinct = false,
  columns,
  limit,
  noLog = false,
  level = 1,
  severity = 'I'
}: table_fetch_Props): Promise<TableResult<any[]>> {
  let sqlQuery = ''
  let values: any[] = []
  try {
    //
    //  Build the SQL with placeholders
    //
    const built = buildSql_Placeholders({
      table,
      whereColumnValuePairs,
      orderBy,
      distinct,
      columns,
      limit
    })
    sqlQuery = built.sqlQuery
    values = built.values
    //
    //  Execute the query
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
      severity
    })
    //
    //  Return rows
    //
    return { ok: true, data: data.rows, error: null }
    //
    //  Errors
    //
  } catch (error) {
    const errorMessage = `Table(${table}) SQL FAILED`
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
    return { ok: false, data: [], error: (error as Error).message }
  }
}

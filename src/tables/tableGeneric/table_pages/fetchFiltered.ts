//==============================================================================================
//  1) DESCRIPTION
//    fetchFiltered — SELECTs one page of a table's rows, with optional filters
//
//    Parameters:
//      table           — table name
//      joins           — optional LEFT JOINs, each { table, on }
//      filters         — optional WHERE filters (column/operator/value); LIKE looks for the value
//                        anywhere in the column
//      orderBy         — optional ORDER BY clause
//      limit, offset   — optional: rows to return, and rows to skip first
//      caller          — logging caller identity
//      noLog           — suppresses the query-level trace log; defaults to false
//      skipCache       — accepted for rs7-shared's callers; does nothing (no cache here)
//      level, severity — logging level/severity; default 1/'I'
//
//    Returns:
//      a TableResult<any[]> — the matching rows for this page, or an error message
//
//  2) NOTES
//    offset without limit skips rows and returns all the rest.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's fetchFiltered, without its cache, joins and
//                 distinctColumns; noLog added
//    2026-12-31 — joins added
//==============================================================================================

import { sql } from '../../db'
import type { Filter, JoinParams, TableResult } from '../../structures'
import { buildSql_Readable } from '../buildSql_Readable'
import { write_logging } from '../write_logging'
import { buildSqlQuery } from './buildSqlQuery'

export type fetchFiltered_Props = {
  table: string
  joins?: JoinParams[]
  filters?: Filter[]
  orderBy?: string
  limit?: number
  offset?: number
  caller: string
  noLog?: boolean
  skipCache?: boolean
  level?: number
  severity?: string
}

const functionName = 'fetchFiltered'
//
//  SQLite has no OFFSET without LIMIT; a negative limit means no limit
//
const NO_LIMIT = -1

export async function fetchFiltered({
  table,
  joins = [],
  filters = [],
  orderBy,
  limit,
  offset,
  caller,
  noLog = false,
  level = 1,
  severity = 'I'
}: fetchFiltered_Props): Promise<TableResult<any[]>> {
  let sqlQuery = ''
  let values: (string | number)[] = []
  try {
    //
    //  Build the SQL with placeholders
    //
    const { fromWhere, queryValues } = buildSqlQuery({ table, joins, filters })
    values = queryValues
    sqlQuery = `SELECT * ${fromWhere}`
    if (orderBy) sqlQuery += ` ORDER BY ${orderBy}`
    if (limit !== undefined || offset !== undefined) {
      values.push(limit ?? NO_LIMIT)
      sqlQuery += ` LIMIT $${values.length}`
    }
    if (offset !== undefined) {
      values.push(offset)
      sqlQuery += ` OFFSET $${values.length}`
    }
    //
    //  Execute the query
    //
    const db = await sql()
    const data = await db.query({
      query: sqlQuery,
      params: values,
      functionName,
      caller,
      noLog,
      table,
      level,
      severity
    })
    return { ok: true, data: data.rows, error: null }
  } catch (error) {
    write_logging({
      lg_caller: caller,
      lg_functionname: functionName,
      lg_msg: `Table(${table}) SQL FAILED`,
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

//==============================================================================================
//  1) DESCRIPTION
//    fetchTotalRows — counts the rows matching the filters: the total behind fetchFiltered's pages
//
//    Parameters:
//      table           — table name
//      joins           — optional LEFT JOINs, each { table, on }
//      filters         — optional WHERE filters, the same ones given to fetchFiltered
//      caller          — logging caller identity
//      noLog           — suppresses the query-level trace log; defaults to false
//      skipCache       — accepted for rs7-shared's callers; does nothing (no cache here)
//      level, severity — logging level/severity; default 1/'I'
//
//    Returns:
//      a TableResult<number> — the total row count, or an error message
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's fetchTotalRows, without its cache, joins and
//                 distinctColumns; noLog added
//    2026-12-31 — joins added
//==============================================================================================

import { sql } from '../../db'
import type { Filter, JoinParams, TableResult } from '../../structures'
import { buildSql_Readable } from '../buildSql_Readable'
import { write_logging } from '../write_logging'
import { buildSqlQuery } from './buildSqlQuery'

export type fetchTotalRows_Props = {
  table: string
  joins?: JoinParams[]
  filters?: Filter[]
  caller: string
  noLog?: boolean
  skipCache?: boolean
  level?: number
  severity?: string
}

const functionName = 'fetchTotalRows'

export async function fetchTotalRows({
  table,
  joins = [],
  filters = [],
  caller,
  noLog = false,
  level = 1,
  severity = 'I'
}: fetchTotalRows_Props): Promise<TableResult<number>> {
  let sqlQuery = ''
  let values: (string | number)[] = []
  try {
    const { fromWhere, queryValues } = buildSqlQuery({ table, joins, filters })
    values = queryValues
    sqlQuery = `SELECT COUNT(*) AS count ${fromWhere}`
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
    const totalRows = Number(data.rows[0].count)
    return { ok: true, data: totalRows, error: null }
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
    return { ok: false, data: 0, error: (error as Error).message }
  }
}

//==============================================================================================
//  1) DESCRIPTION
//    write_logging — inserts one row into xlg_logging, or falls back to console.log if there is
//    no open database. Never throws — logging failures must not break the caller.
//
//    Parameters:
//      lg_functionname            — the function that generated this log entry
//      lg_dbkey                   — accepted for rs7-shared's callers; there is only one
//                                   database here, so normally null
//      lg_table                   — table this entry relates to, if any
//      lg_msg                     — the log message
//      lg_severity                — 'E'/'W'/'I'/'D'; defaults to 'E'
//      lg_level                   — log level; defaults to 1
//      lg_isupdate                — whether this entry represents a write; defaults to false
//      lg_caller                  — logging caller identity
//      lg_sql_raw, lg_sql_params,
//      lg_sql_readable            — optional SQL trace fields
//
//    Returns:
//      true if the row was actually inserted, false if suppressed, printed to the console
//      instead, or the insert failed
//
//  2) NOTES
//    'E', 'W' and 'D' are always written; 'I' only in the test build (db_start's isTestBuild).
//    An app without expo-sqlite, or before db_start has run, gets every entry on the console.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from rs7-shared's write_logging
//==============================================================================================

import { db_isOpen, db_isTestBuild, sql } from '../db'
import type { WriteLoggingProps } from '../structures'

export async function write_logging({
  lg_functionname,
  lg_dbkey = null,
  lg_table = '',
  lg_msg,
  lg_severity = 'E',
  lg_level = 1,
  lg_isupdate = false,
  lg_caller = '',
  lg_sql_raw,
  lg_sql_params,
  lg_sql_readable
}: WriteLoggingProps): Promise<boolean> {
  const functionName = 'write_logging'
  try {
    //
    //  No database — fall back to console
    //
    if (!db_isOpen()) {
      console.log(`[${lg_severity}] ${lg_functionname} | ${lg_msg}`)
      return false
    }
    //
    //  Skip 'I' severity outside the test build
    //
    if (lg_severity === 'I' && !db_isTestBuild()) return false
    //
    //  Get datetime in UTC
    //
    const currentDate = new Date()
    const lg_datetime = currentDate.toISOString()
    //
    //  Trim message
    //
    const lg_msgTrim = lg_msg.trim()
    //
    //  Params — map undefined to an object marker so it stays distinguishable from a real
    //  null once serialized
    //
    const lg_sql_paramsJson = lg_sql_params
      ? JSON.stringify(lg_sql_params.map(p => (p === undefined ? { __undefined__: true } : p)))
      : null
    //
    //  Query statement
    //
    const sqlQueryStatement = `
    INSERT INTO xlg_logging (
      lg_severity,
      lg_level,
      lg_isupdate,
      lg_caller,
      lg_functionname,
      lg_dbkey,
      lg_table,
      lg_msg,
      lg_datetime,
      lg_sql_raw,
      lg_sql_params,
      lg_sql_readable
      )
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
  `
    const queryValues = [
      lg_severity,
      lg_level,
      lg_isupdate,
      lg_caller,
      lg_functionname,
      lg_dbkey,
      lg_table,
      lg_msgTrim,
      lg_datetime,
      lg_sql_raw ?? null,
      lg_sql_paramsJson,
      lg_sql_readable ?? null
    ]
    //
    //  Execute the sql
    //
    const db = await sql()
    await db.query({
      caller: lg_caller,
      query: sqlQueryStatement,
      params: queryValues,
      functionName: functionName
    })
    //
    //  Return inserted log
    //
    return true
    //
    //  Errors
    //
  } catch (error) {
    console.error('write_logging failed: ' + (error as Error).message)
    console.log(`[${lg_severity}] ${lg_functionname} | ${lg_msg}`)
    return false
  }
}

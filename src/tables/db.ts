//==============================================================================================
//  1) DESCRIPTION
//    sql — the shared SQLite query entrypoint, the counterpart of rs7-shared's db.ts. Callers do
//    `const db = await sql()` and call `db.query(...)`, which logs the query and runs it on the
//    app's one database file.
//
//    Returns:
//      the shared { query } handler; query returns { rows } and throws on failure
//
//  2) NOTES
//    The database is opened by db_start (db_start.ts), which hands it over with db_set. Until
//    then every query throws, so the table functions return ok: false.
//    This file must not import expo-sqlite, not even its types: write_logging uses it, and must
//    work in an app that doesn't have expo-sqlite installed.
//    There is one database, so rs7-shared's routing and dbKey don't exist here.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from rs7-shared's db.ts
//    2026-12-30 — attachedAliases, for db_attach, db_detach and db_isAttached
//==============================================================================================

import { buildSql_Readable } from './tableGeneric/buildSql_Readable'
import { normalizeSql } from './tableGeneric/normalizeSql'
import { write_logging } from './tableGeneric/write_logging'

type QueryOptions = {
  query: string
  params?: any[]
  functionName?: string
  caller: string
  noLog?: boolean
  table?: string
  level?: number
  isupdate?: boolean
  severity?: string
}
type QueryResult = { rows: any[] }

//
//  The part of expo-sqlite's SQLiteDatabase that this package uses
//
export type DbHandle = {
  execAsync: (source: string) => Promise<void>
  getAllAsync: (source: string, params: any[]) => Promise<any[]>
  withTransactionAsync: (task: () => Promise<void>) => Promise<void>
}

type DbState = {
  handle: DbHandle
  isTestBuild: boolean
}
let dbState: DbState | null = null

//
//  The names of the attached files, in lower case because SQLite ignores case in them. Changed
//  by db_attach and db_detach only
//
export const attachedAliases = new Set<string>()

const sqlHandler = { query: runQuery }

export async function sql(): Promise<typeof sqlHandler> {
  return sqlHandler
}

//----------------------------------------------------------------------------------
//  runQuery — logs the query trace (unless noLog), runs the query on the database,
//  and logs any failure
//
//  Params: the query, its $1/$2/... values, and the logging details
//
//  Returns:
//    { rows } — the result rows (throws on failure, after logging)
//----------------------------------------------------------------------------------
async function runQuery({
  query,
  params = [],
  functionName = 'Unknown',
  caller = '',
  noLog = false,
  table = '',
  level = 1,
  isupdate = false,
  severity = 'I'
}: QueryOptions): Promise<QueryResult> {
  //
  //  Remove redundant spaces for the log only — the query itself is sent as written, since
  //  spaces matter inside quoted text
  //
  const logQuery = normalizeSql(query)
  //
  //  Logging
  //
  if (!noLog) log_query(functionName, logQuery, params, caller, table, level, isupdate, severity)
  //
  //  Run the query
  //
  try {
    if (!dbState) throw new Error('The database is not open: db_start has not run')
    const sqliteQuery = toSqlitePlaceholders(query)
    const sqliteParams = params.map(toSqliteValue)
    const rows = await dbState.handle.getAllAsync(sqliteQuery, sqliteParams)
    return { rows }
  } catch (error) {
    const errorMessage = (error as Error).message
    if (functionName !== 'write_logging') {
      write_logging({
        lg_caller: caller,
        lg_functionname: functionName,
        lg_msg: errorMessage,
        lg_severity: 'E',
        lg_table: table,
        lg_level: level,
        lg_isupdate: isupdate,
        lg_sql_raw: logQuery,
        lg_sql_params: params,
        lg_sql_readable: buildSql_Readable(logQuery, params)
      })
    }
    console.error(`[db.ts] Query failed (table=${table || 'n/a'}): ${errorMessage}`)
    throw error
  }
}

//----------------------------------------------------------------------------------
//  log_query — writes the query-level trace log entry for one query (skipped for
//  write_logging itself, to avoid infinite recursion)
//
//  Params:
//    functionName    — the calling function's name (used as lg_functionname)
//    query, params   — the SQL and its values
//    caller          — logging caller identity
//    table           — table name, if any
//    level, severity — logging level/severity
//    isupdate        — whether this query is a write
//----------------------------------------------------------------------------------
function log_query(
  functionName: string,
  query: string,
  params: any[],
  caller: string,
  table: string,
  level: number,
  isupdate: boolean,
  severity: string
): void {
  //
  //  Do not recursive for logging
  //
  if (functionName === 'write_logging') return

  write_logging({
    lg_functionname: functionName,
    lg_msg: 'DB_SQL',
    lg_severity: severity,
    lg_caller: caller,
    lg_table: table,
    lg_level: level,
    lg_isupdate: isupdate,
    lg_sql_raw: query,
    lg_sql_params: params,
    lg_sql_readable: buildSql_Readable(query, params)
  })
}

//----------------------------------------------------------------------------------
//  toSqlitePlaceholders — turns Postgres's $1, $2, ... into SQLite's ?1, ?2, ...
//  Params:  query — the SQL; quoted text in it is left alone
//  Returns: the SQL to run
//----------------------------------------------------------------------------------
function toSqlitePlaceholders(query: string): string {
  const sqliteQuery = query.replace(
    /'(?:[^']|'')*'|"(?:[^"]|"")*"|\$(\d+)/g,
    (match: string, digits: string | undefined) => (digits === undefined ? match : `?${digits}`)
  )
  return sqliteQuery
}

//----------------------------------------------------------------------------------
//  toSqliteValue — a value as SQLite can store it: an array becomes JSON text
//  Params:  value — the value passed by the caller
//  Returns: the value to bind (expo-sqlite itself turns true/false into 1/0)
//----------------------------------------------------------------------------------
function toSqliteValue(value: any): any {
  const sqliteValue = Array.isArray(value) ? JSON.stringify(value) : value
  return sqliteValue
}

//----------------------------------------------------------------------------------
//  db_set — hands over the open database; called by db_start only
//  Params:  state — the open database, and whether this is the test build
//----------------------------------------------------------------------------------
export function db_set(state: DbState): void {
  dbState = state
}

//----------------------------------------------------------------------------------
//  db_isOpen — whether db_start has opened the database
//  Returns: true once it has
//----------------------------------------------------------------------------------
export function db_isOpen(): boolean {
  const isOpen = dbState !== null
  return isOpen
}

//----------------------------------------------------------------------------------
//  db_isTestBuild — whether this is the test build, as passed to db_start
//  Returns: false until the database is open
//----------------------------------------------------------------------------------
export function db_isTestBuild(): boolean {
  const isTestBuild = dbState?.isTestBuild ?? false
  return isTestBuild
}

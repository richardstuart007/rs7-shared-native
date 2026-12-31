//==============================================================================================
//  1) DESCRIPTION
//    structures — the types used by the table functions and logging, the same as rs7-shared's.
//
//  2) NOTES
//    Differences from rs7-shared, because SQLite has no date, boolean or JSON types:
//    table_Logging's lg_datetime is ISO text, lg_isupdate is 1 or 0 and lg_sql_params is JSON
//    text. SchemaStep is new here.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, copied from rs7-shared
//    2026-12-30 — new type Filter, for fetchFiltered and fetchTotalRows
//    2026-12-31 — new type JoinParams, for table_fetch_join and the paged functions
//==============================================================================================

//
//  Uniform result shape for every table function — never thrown, always returned, so a caller
//  can check `ok`/`error` instead of wrapping every call in try/catch
//
export type TableResult<T> = {
  ok: boolean
  data: T
  error: string | null
}

//
//  Comparison operators
//
export type Comparison_operator =
  | '='
  | '<>'
  | 'LIKE'
  | 'NOT LIKE'
  | '>'
  | '>='
  | '<'
  | '<='
  | 'IN'
  | 'NOT IN'
  | 'IS NULL'
  | 'IS NOT NULL'
  | 'ARRAY_OVERLAP'

//
//  Column-value pairs
//
export type ColumnValuePair = {
  column: string
  value: string | number | boolean | null | (string | number)[]
  operator?: Comparison_operator
}
export type WriteColumnValuePair = {
  column: string
  value: string | number | boolean | null | string[] | number[]
}
export type TableColumnValuePairs = {
  table: string
  whereColumnValuePairs: ColumnValuePair[]
}

//
//  A LEFT JOIN of table_fetch_join, fetchFiltered and fetchTotalRows
//
export type JoinParams = {
  table: string
  on: string
}

//
//  A filter of fetchFiltered and fetchTotalRows
//
export type Filter = {
  column: string
  operator: Comparison_operator
  value: string | number | (string | number)[]
}

//
//  Logging table structure
//
export type table_Logging = {
  lg_lgid: number
  lg_severity: string
  lg_level: number
  lg_isupdate: number
  lg_caller: string
  lg_functionname: string
  lg_dbkey: string | null
  lg_table: string
  lg_msg: string
  lg_datetime: string
  lg_sql_raw: string | null
  lg_sql_params: string | null
  lg_sql_readable: string | null
}
export type WriteLoggingProps = {
  lg_functionname: string
  lg_dbkey?: string | null
  lg_table?: string
  lg_msg: string
  lg_severity?: string
  lg_level?: number
  lg_isupdate?: boolean
  lg_caller: string
  lg_sql_raw?: string
  lg_sql_params?: any[]
  lg_sql_readable?: string
}

//
//  One step of an app's schema: SQL run once on each phone, in step order
//
export type SchemaStep = {
  step: number
  description: string
  sql: string
}

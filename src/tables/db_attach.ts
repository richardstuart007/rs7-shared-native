//==============================================================================================
//  1) DESCRIPTION
//    db_attach — attaches another SQLite file, e.g. a downloaded one, to the open database, so
//    the table functions can read its tables.
//
//    Parameters:
//      path   — the file: a file:// URI, as expo-file-system gives it, or a plain path
//      alias  — the name to attach it under: letters, digits and _ only
//      caller — logging caller identity
//
//    Returns:
//      a TableResult<null> — ok, or an error message. Never throws.
//
//  2) NOTES
//    Fails if db_start has not run, if the alias is already attached, or if the file is not a
//    SQLite database.
//    SQLite creates a missing file, empty, and reports success. So a file without tables is
//    detached again and reported as a failure; the empty file stays on the phone.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new
//==============================================================================================

import { attachedAliases, sql } from './db'
import { db_detach } from './db_detach'
import type { TableResult } from './structures'
import { write_logging } from './tableGeneric/write_logging'

export type db_attach_Props = {
  path: string
  alias: string
  caller: string
}

const functionName = 'db_attach'
const ALIAS_PATTERN = /^[A-Za-z0-9_]+$/

export async function db_attach({
  path,
  alias,
  caller
}: db_attach_Props): Promise<TableResult<null>> {
  try {
    if (!ALIAS_PATTERN.test(alias)) {
      throw new Error('the alias may only have letters, digits and _')
    }
    const plainPath = toPlainPath(path)
    const db = await sql()
    await db.query({
      query: 'ATTACH DATABASE $1 AS $2',
      params: [plainPath, alias],
      functionName,
      caller
    })
    attachedAliases.add(alias.toLowerCase())
    //
    //  A missing file has just been created, empty: undo the attach
    //
    const hasTables = await fileHasTables(alias, caller)
    if (!hasTables) {
      await db_detach({ alias, caller })
      throw new Error('the file is missing or has no tables')
    }
    return { ok: true, data: null, error: null }
  } catch (error) {
    const errorMessage = `Attach(${alias}) path(${path}) FAILED: ${(error as Error).message}`
    write_logging({
      lg_caller: caller,
      lg_functionname: functionName,
      lg_msg: errorMessage,
      lg_severity: 'E'
    })
    return { ok: false, data: null, error: errorMessage }
  }
}

//----------------------------------------------------------------------------------
//  toPlainPath — turns a file:// URI into the path SQLite needs
//  Params:  path — a file:// URI or a plain path
//  Returns: the plain path, with %20 etc. decoded; a plain path is returned as it is
//----------------------------------------------------------------------------------
function toPlainPath(path: string): string {
  const uriPrefix = 'file://'
  if (!path.startsWith(uriPrefix)) return path
  const plainPath = decodeURIComponent(path.slice(uriPrefix.length))
  return plainPath
}

//----------------------------------------------------------------------------------
//  fileHasTables — whether the attached file has any tables
//  Params:  alias, caller — as db_attach
//  Returns: true if it has; false if not, or if it can't be read (that is logged)
//----------------------------------------------------------------------------------
async function fileHasTables(alias: string, caller: string): Promise<boolean> {
  try {
    const db = await sql()
    const { rows } = await db.query({
      query: `SELECT name FROM "${alias}".sqlite_master WHERE type = 'table' LIMIT 1`,
      functionName,
      caller
    })
    const hasTables = rows.length > 0
    return hasTables
  } catch {
    return false
  }
}

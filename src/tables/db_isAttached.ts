//==============================================================================================
//  1) DESCRIPTION
//    db_isAttached — whether a file is attached under this name.
//
//    Parameters:
//      alias — the name given to db_attach; upper/lower case doesn't matter
//
//    Returns:
//      true if it is attached
//
//  2) NOTES
//    Reads a list in memory, so it doesn't know about an ATTACH run through table_query.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new
//==============================================================================================

import { attachedAliases } from './db'

export function db_isAttached(alias: string): boolean {
  const isAttached = attachedAliases.has(alias.toLowerCase())
  return isAttached
}

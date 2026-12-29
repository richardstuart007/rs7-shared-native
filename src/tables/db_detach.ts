//==============================================================================================
//  1) DESCRIPTION
//    db_detach — detaches a file attached with db_attach, so the app can replace it.
//
//    Parameters:
//      alias  — the name it was attached under
//      caller — logging caller identity
//
//    Returns:
//      a TableResult<null> — ok, also when the alias isn't attached, or an error message.
//      Never throws.
//
//  2) NOTES
//    Fails while a query is still reading the file ("database is locked"). It is then still
//    attached and must not be replaced.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new
//==============================================================================================

import { attachedAliases, sql } from './db'
import { db_isAttached } from './db_isAttached'
import type { TableResult } from './structures'
import { write_logging } from './tableGeneric/write_logging'

export type db_detach_Props = {
  alias: string
  caller: string
}

const functionName = 'db_detach'

export async function db_detach({ alias, caller }: db_detach_Props): Promise<TableResult<null>> {
  try {
    if (!db_isAttached(alias)) return { ok: true, data: null, error: null }

    const db = await sql()
    await db.query({
      query: 'DETACH DATABASE $1',
      params: [alias],
      functionName,
      caller
    })
    attachedAliases.delete(alias.toLowerCase())
    return { ok: true, data: null, error: null }
  } catch (error) {
    const errorMessage = `Detach(${alias}) FAILED: ${(error as Error).message}`
    write_logging({
      lg_caller: caller,
      lg_functionname: functionName,
      lg_msg: errorMessage,
      lg_severity: 'E'
    })
    return { ok: false, data: null, error: errorMessage }
  }
}

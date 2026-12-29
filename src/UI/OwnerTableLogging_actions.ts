//==============================================================================================
//  1) DESCRIPTION
//    action_truncateLogging — empties xlg_logging, the log on this phone
//
//    Returns:
//      a TableResult<any[]> — ok, or an error message
//
//  2) NOTES
//    Destructive SQL in code, approved by the user (2026-12-30) for this table only.
//    Row ids carry on from the last one, where rs7-shared's truncate restarts them at 1. In the
//    test build the delete itself is logged, so one row is left.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's action_truncateLogging
//==============================================================================================

import type { TableResult } from '../tables/structures'
import { table_delete } from '../tables/tableGeneric/table_delete'

export async function action_truncateLogging(): Promise<TableResult<any[]>> {
  const result = await table_delete({
    table: 'xlg_logging',
    caller: 'OwnerTableLogging',
    noLog: true
  })
  return result
}

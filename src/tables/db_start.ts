//==============================================================================================
//  1) DESCRIPTION
//    db_start — opens the app's database file (creating it the first time) and gets it ready.
//    The app awaits it once, before its first screen.
//
//    In order: opens the file; creates this package's own tables (xlg_logging, xsp_schemasteps,
//    xav_appversion); if the app version differs from the stored one, clears xlg_logging and
//    stores the new version; runs the app's new schema steps.
//
//    Parameters:
//      isTestBuild  — whether this is the test build; the app passes its TEST_BUILD. 'I' log
//                     entries are only written when true
//      databaseName — the database's file name, e.g. 'rs7chess.db'
//      schemaSteps  — the app's schema steps: its full list, every time
//
//    Returns:
//      a TableResult<null> — ok, or an error message for the app to show. Never throws.
//
//  2) NOTES
//    This is the only file that imports expo-sqlite, so an app that doesn't call db_start
//    doesn't need it.
//    Calling it again returns the first call's result, unless that failed: then it tries again.
//    If only an app step failed, the database is still open and the failure is in the log, but
//    the app's tables may be missing or out of date.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new
//==============================================================================================

import { openDatabaseAsync } from 'expo-sqlite'

import { appVersion } from '../appVersion'
import { db_set, type DbHandle } from './db'
import { schema_run } from './schema_run'
import type { SchemaStep, TableResult } from './structures'
import { write_logging } from './tableGeneric/write_logging'

export type db_start_Props = {
  isTestBuild: boolean
  databaseName: string
  schemaSteps: SchemaStep[]
}

const functionName = 'db_start'

//
//  This package's own tables. The same rules as an app's steps: never edit or renumber a
//  released step, add a new one
//
const PACKAGE_SCHEMA_STEPS: SchemaStep[] = [
  {
    step: 1,
    description: 'xlg_logging',
    sql: `
      CREATE TABLE xlg_logging (
        lg_lgid INTEGER PRIMARY KEY AUTOINCREMENT,
        lg_severity TEXT,
        lg_level INTEGER NOT NULL DEFAULT 1,
        lg_isupdate INTEGER NOT NULL DEFAULT 0,
        lg_caller TEXT DEFAULT '',
        lg_functionname TEXT NOT NULL,
        lg_dbkey TEXT,
        lg_table TEXT DEFAULT '',
        lg_msg TEXT NOT NULL,
        lg_datetime TEXT NOT NULL,
        lg_sql_raw TEXT,
        lg_sql_params TEXT,
        lg_sql_readable TEXT
      )`
  },
  {
    step: 2,
    description: 'xav_appversion',
    sql: `
      CREATE TABLE xav_appversion (
        av_avid INTEGER PRIMARY KEY AUTOINCREMENT,
        av_version TEXT NOT NULL,
        av_datetime TEXT NOT NULL
      )`
  }
]

let startPromise: Promise<TableResult<null>> | null = null

export async function db_start(props: db_start_Props): Promise<TableResult<null>> {
  if (!startPromise) startPromise = startDatabase(props)
  const result = await startPromise
  if (!result.ok) startPromise = null
  return result
}

//----------------------------------------------------------------------------------
//  startDatabase — does the work of db_start, once
//  Params:  as db_start
//  Returns: as db_start
//----------------------------------------------------------------------------------
async function startDatabase({
  isTestBuild,
  databaseName,
  schemaSteps
}: db_start_Props): Promise<TableResult<null>> {
  try {
    const handle: DbHandle = await openDatabaseAsync(databaseName)
    await handle.execAsync('PRAGMA journal_mode = WAL')
    await schema_run({ handle, owner: 'package', schemaSteps: PACKAGE_SCHEMA_STEPS })
    await clearLogOnNewVersion(handle)
    //
    //  The app's steps run before the database is handed over, so no other query can get into
    //  a step's transaction. It is handed over even if a step fails, so the failure is logged
    //
    try {
      await schema_run({ handle, owner: 'app', schemaSteps })
    } finally {
      db_set({ handle, isTestBuild })
    }
    return { ok: true, data: null, error: null }
  } catch (error) {
    const errorMessage = `Database(${databaseName}) start FAILED: ${(error as Error).message}`
    console.error(`${functionName}: ${errorMessage}`)
    await write_logging({
      lg_caller: functionName,
      lg_functionname: functionName,
      lg_msg: errorMessage,
      lg_severity: 'E'
    })
    return { ok: false, data: null, error: errorMessage }
  }
}

//----------------------------------------------------------------------------------
//  clearLogOnNewVersion — if the app version differs from the one in xav_appversion,
//  empties xlg_logging and stores the new version (xav_appversion holds one row)
//  Params:  handle — the open database
//----------------------------------------------------------------------------------
async function clearLogOnNewVersion(handle: DbHandle): Promise<void> {
  const av_version = appVersion()
  const versionRows = await handle.getAllAsync('SELECT av_version FROM xav_appversion', [])
  const storedVersion = versionRows[0]?.av_version
  if (storedVersion === av_version) return

  const av_datetime = new Date().toISOString()
  await handle.withTransactionAsync(async () => {
    await handle.getAllAsync('DELETE FROM xlg_logging', [])
    await handle.getAllAsync('DELETE FROM xav_appversion', [])
    await handle.getAllAsync(
      'INSERT INTO xav_appversion (av_version, av_datetime) VALUES (?1, ?2)',
      [av_version, av_datetime]
    )
  })
}

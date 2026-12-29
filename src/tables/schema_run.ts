//==============================================================================================
//  1) DESCRIPTION
//    schema_run — runs the schema steps that have not run on this phone yet, in order, and
//    records each one in xsp_schemasteps. Used by db_start only.
//
//    Parameters:
//      handle      — the open database
//      owner       — whose list it is: 'package' (this package's own tables) or 'app'
//      schemaSteps — the full list, numbered 1, 2, 3, ... with no gaps
//
//  2) NOTES
//    Each step runs in one transaction with its xsp_schemasteps row, so it is either complete
//    and recorded, or undone. The first failure throws and later steps don't run; the failed
//    step is tried again at the next start.
//    A step's SQL may hold several statements, but not BEGIN, COMMIT or ROLLBACK.
//    The two owners are numbered separately, so the package can add a step without touching an
//    app's numbers.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new
//==============================================================================================

import type { DbHandle } from './db'
import type { SchemaStep } from './structures'

type SchemaOwner = 'package' | 'app'

type Props = {
  handle: DbHandle
  owner: SchemaOwner
  schemaSteps: SchemaStep[]
}

const CREATE_SCHEMASTEPS = `
  CREATE TABLE IF NOT EXISTS xsp_schemasteps (
    sp_spid INTEGER PRIMARY KEY AUTOINCREMENT,
    sp_owner TEXT NOT NULL,
    sp_step INTEGER NOT NULL,
    sp_description TEXT NOT NULL,
    sp_datetime TEXT NOT NULL
  )`

export async function schema_run({ handle, owner, schemaSteps }: Props): Promise<void> {
  checkStepNumbers(owner, schemaSteps)

  await handle.execAsync(CREATE_SCHEMASTEPS)
  const lastRows = await handle.getAllAsync(
    'SELECT COALESCE(MAX(sp_step), 0) AS sp_step FROM xsp_schemasteps WHERE sp_owner = ?1',
    [owner]
  )
  const lastStep = Number(lastRows[0].sp_step)

  for (const schemaStep of schemaSteps) {
    if (schemaStep.step > lastStep) await runStep(handle, owner, schemaStep)
  }
}

//----------------------------------------------------------------------------------
//  checkStepNumbers — throws unless the steps are numbered 1, 2, 3, ... in order
//  Params:  owner, schemaSteps — as schema_run
//----------------------------------------------------------------------------------
function checkStepNumbers(owner: SchemaOwner, schemaSteps: SchemaStep[]): void {
  schemaSteps.forEach(({ step }, index) => {
    const expectedStep = index + 1
    if (step !== expectedStep) {
      throw new Error(`Schema steps (${owner}): found step ${step}, expected ${expectedStep}`)
    }
  })
}

//----------------------------------------------------------------------------------
//  runStep — runs one step and records it, both or neither
//  Params:  handle, owner — as schema_run; schemaStep — the step
//----------------------------------------------------------------------------------
async function runStep(
  handle: DbHandle,
  owner: SchemaOwner,
  schemaStep: SchemaStep
): Promise<void> {
  const { step, description, sql } = schemaStep
  const sp_datetime = new Date().toISOString()
  try {
    await handle.withTransactionAsync(async () => {
      await handle.execAsync(sql)
      await handle.getAllAsync(
        `INSERT INTO xsp_schemasteps (sp_owner, sp_step, sp_description, sp_datetime)
         VALUES (?1, ?2, ?3, ?4)`,
        [owner, step, description, sp_datetime]
      )
    })
  } catch (error) {
    const message = (error as Error).message
    throw new Error(`Schema step ${step} (${owner}: ${description}) FAILED: ${message}`)
  }
}

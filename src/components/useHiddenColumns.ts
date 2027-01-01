//==============================================================================================
//  1) DESCRIPTION
//    useHiddenColumns — the columns hidden in one table, remembered after the app is closed. Goes
//    with MyColumnPicker.
//
//    Parameters:
//      storageKey — the exact name the choice is saved under, one per table, starting with rs7_.
//                   It is also a file name: letters, digits, "_", "-" and "." only
//
//    Returns:
//      hiddenKeys    — the keys of the hidden columns; empty until loaded
//      setHiddenKeys — changes them, and saves them
//      loaded        — true once the saved choice has been read, or the user has made one; false
//                      again when storageKey changes, until the new one has been read
//
//  2) NOTES
//    Saved as a JSON list: on a phone in a file named storageKey in the app's document folder
//    (needs expo-file-system), on web in localStorage.
//    The hidden keys are saved, not the shown ones, so a column added later shows by default.
//    Missing, unreadable or invalid data means every column shows. A failed save is logged, and the
//    choice then lasts only while the table is on screen.
//    Reads and saves run one at a time, in order, so the last choice is the one saved, and a table
//    opened again straight away gets it.
//    rs7-shared's useHiddenColumns returns the same and follows the same rules: keep them in sync.
//
//  3) CHANGE HISTORY
//    2027-01-01 — new
//==============================================================================================

import { useEffect, useState } from 'react'
import { Platform } from 'react-native'
import { File, Paths } from 'expo-file-system'

import { write_logging } from '../tables/tableGeneric/write_logging'

type HiddenColumns = {
  hiddenKeys: string[]
  setHiddenKeys: (hiddenKeys: string[]) => void
  loaded: boolean
}

type Choice = {
  storageKey: string
  hiddenKeys: string[]
}

const functionName = 'useHiddenColumns'
const NONE_HIDDEN: string[] = []

//
//  The last read or save started; the next one waits for it
//
let lastTurn: Promise<unknown> = Promise.resolve()

export function useHiddenColumns(storageKey: string): HiddenColumns {
  const [choice, setChoice] = useState<Choice | null>(null)

  useEffect(() => {
    let isCurrent = true
    async function load() {
      const savedKeys = await runInTurn(() => readHiddenKeys(storageKey))
      if (!isCurrent) return
      //
      //  A choice the user made during the read is kept
      //
      setChoice(current =>
        current?.storageKey === storageKey ? current : { storageKey, hiddenKeys: savedKeys }
      )
    }
    load()
    return () => {
      isCurrent = false
    }
  }, [storageKey])

  //
  //  A choice belonging to the previous storageKey doesn't count
  //
  const currentChoice = choice?.storageKey === storageKey ? choice : null
  const hiddenKeys = currentChoice?.hiddenKeys ?? NONE_HIDDEN
  const loaded = currentChoice !== null

  return { hiddenKeys, setHiddenKeys, loaded }

  //----------------------------------------------------------------------------------------------
  //  setHiddenKeys — changes the hidden columns at once, then saves them
  //  Params:  newHiddenKeys — the keys of every column to hide
  //----------------------------------------------------------------------------------------------
  function setHiddenKeys(newHiddenKeys: string[]): void {
    setChoice({ storageKey, hiddenKeys: newHiddenKeys })
    runInTurn(() => writeHiddenKeys(storageKey, newHiddenKeys))
  }
}

//----------------------------------------------------------------------------------
//  runInTurn — runs a read or save after the ones already started
//  Params:  work — the read or save; it must never throw
//  Returns: what work returns
//----------------------------------------------------------------------------------
function runInTurn<T>(work: () => Promise<T>): Promise<T> {
  const turn = runAfter(lastTurn, work)
  lastTurn = turn
  return turn
}

//----------------------------------------------------------------------------------
//  runAfter — waits for one piece of work, then runs the next
//  Params:  previous — the work to wait for
//           work     — the work to run
//  Returns: what work returns
//----------------------------------------------------------------------------------
async function runAfter<T>(previous: Promise<unknown>, work: () => Promise<T>): Promise<T> {
  await previous
  const result = await work()
  return result
}

//----------------------------------------------------------------------------------
//  readHiddenKeys — the saved choice
//  Params:  storageKey — the name it is saved under
//  Returns: the hidden keys; empty when none are saved or they can't be read
//----------------------------------------------------------------------------------
async function readHiddenKeys(storageKey: string): Promise<string[]> {
  try {
    const text =
      Platform.OS === 'web' ? localStorage.getItem(storageKey) : await readFileText(storageKey)
    if (text === null) return NONE_HIDDEN
    const parsed: unknown = JSON.parse(text)
    if (!isStringList(parsed)) throw new Error('not a list of column keys')
    return parsed
  } catch (error) {
    write_logging({
      lg_caller: functionName,
      lg_functionname: 'readHiddenKeys',
      lg_msg: `Hidden columns(${storageKey}) not read: ${(error as Error).message}`,
      lg_severity: 'E'
    })
    return NONE_HIDDEN
  }
}

//----------------------------------------------------------------------------------
//  readFileText — the text of the saved file on a phone
//  Params:  storageKey — the file's name
//  Returns: the text, or null when there is no file
//----------------------------------------------------------------------------------
async function readFileText(storageKey: string): Promise<string | null> {
  const file = new File(Paths.document, storageKey)
  const text = file.exists ? await file.text() : null
  return text
}

//----------------------------------------------------------------------------------
//  isStringList — whether the saved data is what writeHiddenKeys saves
//  Params:  value — the data read
//  Returns: true for a list holding only strings
//----------------------------------------------------------------------------------
function isStringList(value: unknown): value is string[] {
  const isValid = Array.isArray(value) && value.every(item => typeof item === 'string')
  return isValid
}

//----------------------------------------------------------------------------------
//  writeHiddenKeys — saves the choice; a failure is logged, never thrown
//  Params:  storageKey — the name to save it under
//           hiddenKeys — the keys to save
//----------------------------------------------------------------------------------
async function writeHiddenKeys(storageKey: string, hiddenKeys: string[]): Promise<void> {
  try {
    const text = JSON.stringify(hiddenKeys)
    if (Platform.OS === 'web') localStorage.setItem(storageKey, text)
    else await new File(Paths.document, storageKey).write(text)
  } catch (error) {
    write_logging({
      lg_caller: functionName,
      lg_functionname: 'writeHiddenKeys',
      lg_msg: `Hidden columns(${storageKey}) not saved: ${(error as Error).message}`,
      lg_severity: 'E'
    })
  }
}

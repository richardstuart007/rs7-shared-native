//==============================================================================================
//  1) DESCRIPTION
//    file_download — downloads a file from the web straight to the phone's storage, never into
//    memory.
//
//    Parameters:
//      url          — the full address of the file
//      destination  — where the file goes (an expo-file-system File); replaced if it is there
//      timeoutMs    — gives up when the download takes longer than this; no default, on purpose
//      maxBytes     — a larger file is refused; no default, on purpose
//      errorMessage — the error returned when the download fails, for the app to show
//      caller       — logging caller identity
//      onProgress   — optional; called during the download, at most about 10 times a second, with
//                     { bytesWritten, totalBytes }. totalBytes is -1 when the size is not known
//
//    Returns:
//      a TableResult<null> — ok, or an error the app can show: errorMessage, or "The file is too
//      large." for a file over maxBytes. The real reason is logged. Never throws.
//
//  2) NOTES
//    This is the only file that imports expo-file-system, so an app that doesn't call
//    file_download doesn't need it.
//    The download goes to <destination>.part, which is moved into place only when complete. After
//    a failure the .part file is deleted and a file already at the destination is as it was. The
//    exception: the move deletes the old file first, so if the move itself fails, the old file may
//    be gone.
//    A file over maxBytes is stopped as soon as its announced size or the bytes received show it.
//    The file's contents are not checked: that is for the app.
//
//  3) CHANGE HISTORY
//    2027-01-01 — new
//==============================================================================================

import { File, type DownloadProgress } from 'expo-file-system'

import type { TableResult } from '../tables/structures'
import { write_logging } from '../tables/tableGeneric/write_logging'

export type file_download_Props = {
  url: string
  destination: File
  timeoutMs: number
  maxBytes: number
  errorMessage: string
  caller: string
  onProgress?: (progress: DownloadProgress) => void
}

const functionName = 'file_download'
const PART_SUFFIX = '.part'
const TOO_LARGE_ERROR = 'The file is too large.'

export async function file_download({
  url,
  destination,
  timeoutMs,
  maxBytes,
  errorMessage,
  caller,
  onProgress
}: file_download_Props): Promise<TableResult<null>> {
  const partUri = destination.uri + PART_SUFFIX
  const controller = new AbortController()
  let isTimedOut = false
  let isTooLarge = false
  const timer = setTimeout(stopOnTimeout, timeoutMs)

  try {
    const partFile = await File.downloadFileAsync(url, new File(partUri), {
      idempotent: true,
      signal: controller.signal,
      onProgress: checkProgress
    })
    clearTimeout(timer)
    if (partFile.size > maxBytes) isTooLarge = true
    if (isTooLarge) throw new Error('the file is over maxBytes')
    await partFile.move(destination, { overwrite: true })
    return { ok: true, data: null, error: null }
  } catch (error) {
    let reason = (error as Error).message
    if (isTimedOut) reason = `not finished after ${timeoutMs} ms`
    if (isTooLarge) reason = `larger than ${maxBytes} bytes`
    write_logging({
      lg_caller: caller,
      lg_functionname: functionName,
      lg_msg: `Download(${url}) FAILED: ${reason}`,
      lg_severity: 'E'
    })
    deletePartFile(partUri, caller)
    const shownError = isTooLarge ? TOO_LARGE_ERROR : errorMessage
    return { ok: false, data: null, error: shownError }
  } finally {
    clearTimeout(timer)
  }

  //----------------------------------------------------------------------------------------------
  //  stopOnTimeout — stops the download when timeoutMs has passed
  //----------------------------------------------------------------------------------------------
  function stopOnTimeout(): void {
    isTimedOut = true
    controller.abort()
  }

  //----------------------------------------------------------------------------------------------
  //  checkProgress — stops the download when the file is over maxBytes, or else passes the
  //  progress on to the app
  //  Params:  progress — the bytes written, and the announced size or -1
  //----------------------------------------------------------------------------------------------
  function checkProgress(progress: DownloadProgress): void {
    const { bytesWritten, totalBytes } = progress
    if (bytesWritten > maxBytes || totalBytes > maxBytes) {
      isTooLarge = true
      controller.abort()
      return
    }
    onProgress?.(progress)
  }
}

//----------------------------------------------------------------------------------
//  deletePartFile — deletes what a failed download left behind, if anything
//  Params:  partUri — the .part file
//           caller  — as file_download
//----------------------------------------------------------------------------------
function deletePartFile(partUri: string, caller: string): void {
  try {
    const partFile = new File(partUri)
    if (partFile.exists) partFile.delete()
  } catch (error) {
    write_logging({
      lg_caller: caller,
      lg_functionname: functionName,
      lg_msg: `Part file(${partUri}) not deleted: ${(error as Error).message}`,
      lg_severity: 'E'
    })
  }
}

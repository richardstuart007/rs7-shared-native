# PLAN_file-download — rs7-shared-native

## Title
Add file_download: download a file from the web to the phone's storage

Requested for rs7-chess-native, which has its own copy of rs7-bridge-tracker-native's download, itself
copied from rs7-bridgequiz-native. One shared function replaces the copies.

**Findings (2027-01-01)**
- This package has no download function.
- rs7-chess-native already has its copy, `src/snapshotRemote.ts`, with progress added. `syncDatabase.ts`
  is now `snapshotStore.ts`, which calls `downloadSnapshotDb(file, onProgress)`. Its limits are already
  250 MB and 10 minutes.
- `expo-file-system` is not declared here; it is in `node_modules` only because `expo` brings it. All four
  bridge and chess apps already have it, so none needs a new Android build for this.
- On Android a failed download can leave a part file, written over whatever was at the destination.
- `expo-file-system` reports progress (bytes written and total, -1 when unknown) at most every 100 ms.

**Agreed with the user (2027-01-01)**
- Name `file_download`; it returns `TableResult<null>` and never throws, like `db_attach`.
- It downloads to `<destination>.part` and moves that into place only when complete. After any failure the
  `.part` file is deleted and a file already at the destination is as it was. One exception, found when
  checking the plan: `expo-file-system` deletes the old file just before the move, so if that last move
  itself fails (very unlikely: it is a rename in the same folder) the old file may be gone. The guide says
  so. It affects neither app: both download to a spare file, not over the one in use.
- `move` is asynchronous, so it is awaited before `ok` is returned.
- Optional `onProgress({ bytesWritten, totalBytes })`: bytes only, each app makes its own text.
- A file over `maxBytes` is stopped as soon as the announced size or the bytes received pass it, and the
  size is checked again at the end.
- `timeoutMs` and `maxBytes` are required, with no default.

**Signature**

| Parameter | Type | Meaning |
|---|---|---|
| `url` | string | the full address |
| `destination` | `File` (expo-file-system) | where the file goes; replaced if it is there |
| `timeoutMs` | number | gives up after this long |
| `maxBytes` | number | a larger file is refused |
| `errorMessage` | string | what the user is shown when the download fails |
| `caller` | string | logging caller identity |
| `onProgress?` | `(progress: DownloadProgress) => void` | `DownloadProgress` is expo-file-system's own type |

`error` is `errorMessage` for no connection, a wrong address, the time limit or a failed move, and "The file
is too large." (the apps' present text) for a file over `maxBytes`. The log has the real reason each time.

Not included: checking the file's contents and switching to it, which differ in each app.

## Plan
- [x] 1. Do the checks and settle the decisions
- [x] 2. Add `expo-file-system` ~58.0.18 as an optional peer and dev dependency, as `expo-sqlite` is.
      Approval through `safe-install`
- [x] 3. Add `src/files/file_download.ts` with the standard header, and its `./file_download` export. It is
      the only file here that imports `expo-file-system`
- [x] 4. `CONSUMING_PROJECTS.md`: the import table, the optional peer under Install, and a section with an
      example
- [x] 5. Run Prettier and `npx tsc --noEmit`
- [x] 6. Write the text for the rs7-chess-native session: replace the body of `snapshotRemote.ts` with a call
      to `file_download`, keeping its 250 MB, 10 minutes and "Downloading 40 of 119 MB…" text
- [ ] 7. User tests on a phone or tablet, in the chess test build (this package has no app of its own, so it
      must be committed and installed there first): see Testing, written by `#code`. Cases: a good download,
      a wrong address, no connection, a file over `maxBytes`, a time limit that is too short. Each failure
      shows a message, leaves no `.part` file and keeps the file that was there

Later, in their own sessions: rs7-bridge-tracker-native, then rs7-bridgequiz-native if its download is similar.

## Changes

### package.json, package-lock.json
- `expo-file-system` ~58.0.18 as dev dependency and optional peer. The peer entry was written with
  `npm pkg set`: npm's `--save-peer` crashes with this project's `legacy-peer-deps` setting
- New export `./file_download`
- The lockfile's own version now says 1.0.7, as package.json already did

### src/files/file_download.ts
- New: `file_download`, as agreed above

### CONSUMING_PROJECTS.md
- `expo-file-system` under Install, the import, and the section "Downloading a file: file_download"

### Checks
- Prettier and `npx tsc --noEmit` pass
- A temporary script, not kept, ran the real function on the PC against a local web server, with a
  stand-in for expo-file-system that writes as Android does. 10 cases, each with and without a file already
  at the destination, passed in 5 runs: good, good with unknown size, 404, no connection, bad address,
  connection lost part-way, too large (announced and not announced), time limit, failed move. No case left
  a .part file. Not yet run on a phone

## Testing
In the chess test build, after this package is committed, chess's `snapshotRemote.ts` is changed to use it,
and the test build is made. After each failure the games you had must still be there.
- [ ] Sync now: the progress counts up to 119 MB, the app restarts and the games are there
- [ ] Airplane mode, Sync now: the "could not be downloaded" message shows
- [ ] Turn the internet off part-way through a sync: the same message shows
- [ ] SNAPSHOT_DB_FILENAME temporarily changed to a wrong name: the same message shows, and the log on the
      owner page says "response has status: 404"
- [ ] SNAPSHOT_MAXBYTES temporarily 10 MB: "The file is too large." shows almost at once
- [ ] SNAPSHOT_FETCH_TIMEOUT_MS temporarily 2000: the "could not be downloaded" message shows after about 2
      seconds, and the log says "not finished after 2000 ms"
- [ ] The log has no "Part file ... not deleted" entry (that is how a leftover .part file would show)
- [ ] The three constants are put back, and Sync now works again

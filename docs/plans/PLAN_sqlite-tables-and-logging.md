# PLAN_sqlite-tables-and-logging — rs7-shared-native

## Title
Part 2: the SQLite table functions and logging

## Plan

**What it is built on.** SQLite is not a server. It is a database engine built into the app as a
library, and the whole database is one file in the app's own storage on the phone. The package uses
`expo-sqlite`, Expo's own package for SDK 58, which brings SQLite with it, so the app needs nothing
else on the phone.

- `expo-sqlite` is an optional peer: an app that wants the database installs it itself, and needs a
  new Android build after adding it (it is native code).
- Updating the app keeps the data; uninstalling it or clearing its storage deletes the data. The
  test app and the real app each have their own file.

**Agreed (the brief, 2026-12-29):** same names, parameters and result shape as rs7-shared; copy its
logic and change only what SQLite needs; never throws; no routing, no connection address; 'I' logged
only in the test build, 'E' and 'W' always; log cleared when the app version changes; schema changes
run in code, for the native apps only. The originals are copied from rs7-shared commit `4c92e4f`,
which has the IS NULL and other WHERE fixes.

### A. Decisions
Answered by the user 2026-12-29:
- A1. No row cap and no trimming: the log is only cleared when the app version changes
- A2. 'D' is for debugging the real app, so it is not limited to the test build
- A5. An array passed to a write is saved as JSON text, and comes back as text. `ARRAY_OVERLAP` then
  works on such a column (through SQLite's `json_each`)
- A6. `LIKE` keeps SQLite's behaviour: ignores upper/lower case (A–Z). In Postgres case matters
- A8. A screen for reading the log on the phone: yes, as a separate Part 3
- A7. Names: `db_start`, tables `xsp_schemasteps` and `xav_appversion`
- A3. Logging in an app without SQLite: `console.log`, as rs7-shared's `write_logging` does when it
  has no database (the user's idea). One `write_logging` for every app; nothing is kept on the
  phone without SQLite
- A4. Schema steps only add (tables, columns, indexes); one that destroys saved data needs the user's
  explicit agreement each time. The steps, and this rule, belong to the consuming app: this package
  only runs the list it is given and does not check for it. `CONSUMING_PROJECTS.md` tells the apps
### B. Setup
- [x] B1. Install `expo-sqlite` ~58.0.20 as an optional peer and dev dependency. Approval through
      safe-install first
- [x] B3. `src/tables/structures.ts`: `TableResult`, `Comparison_operator`, `ColumnValuePair`,
      `WriteColumnValuePair`, `TableColumnValuePairs`, `table_Logging`, `WriteLoggingProps`, copied.
      `table_Logging` differs: `lg_datetime` is text and `lg_isupdate` is 1/0. New: `SchemaStep`

### C. Database file and start — `src/tables/db.ts`
- [x] C1. `sql()`: same shape as rs7-shared's: `query({ query, params, functionName, caller, noLog,
      table, level, isupdate, severity })` returning `{ rows }`, with the same trace and failure logging.
      SQLite changes: `$1` becomes `?1` outside quoted text, `undefined` becomes null, arrays per A5.
      Before `db_start` has run, every table function returns `ok: false` with a clear message
- [x] C2. `db_start({ isTestBuild, databaseName, schemaSteps })` returning `TableResult`, in its own
      file `src/tables/db_start.ts`: the only file that imports `expo-sqlite`, so an app without it can
      still use `write_logging`. It never
      throws. In order: open the file (WAL mode); create the package's own tables; if the app
      version differs from the stored one, clear `xlg_logging` and store the new one; run new
      schema steps. The app awaits it before its first screen and shows the error if
      `ok` is false
- [x] C3. The package's tables:
      `xlg_logging`: rs7-shared's columns (`lg_dbkey` is kept but always null);
      `xsp_schemasteps`: `sp_spid`, `sp_owner` ('package' or 'app'), `sp_step`, `sp_description`,
      `sp_datetime`;
      `xav_appversion`: `av_avid`, `av_version`, `av_datetime`

### D. Schema runner — `src/tables/schema_run.ts` (used by `db_start`, not exported)
- [x] D1. A step is `{ step, description, sql }`. The list must be numbered 1, 2, 3… with no gaps
- [x] D2. Each new step runs in its own transaction together with its `xsp_schemasteps` row: it is
      either complete and recorded, or undone. A failure stops there, is logged as 'E', and is
      tried again at the next start
- [x] D3. A released step is never edited or renumbered; a correction is a new step

### E. Table functions — `src/tables/tableGeneric/`, named exports
- [x] E1. Helpers, copied: `buildWhereClause` (ARRAY_OVERLAP per A5), `buildSql_Placeholders`,
      `buildSql_Readable`, `normalizeSql`
- [x] E2. `table_fetch`, `table_write`, `table_update`, `table_upsert`, `table_delete`,
      `table_count` (`COUNT(*) AS count`), `table_check`, `table_query`: same parameters and results.
      There is no cache, so `skipCache` is accepted and does nothing

### F. Logging
- [x] F1. `write_logging`: rs7-shared's signature, into `xlg_logging`; 'E', 'W' and 'D' always
      written, 'I' only in the test build. If `db_start` has not run, or the insert fails, it prints
      the entry with `console.log` and returns false, as rs7-shared does

### G. Exports and guide
- [x] G1. package.json `exports`: `db`, `db_start`, `structures`, the eight `table_*`,
      `write_logging`
- [x] G2. `CONSUMING_PROJECTS.md`: install and new-build note, starting up, schema steps, each function,
      what the accepted options do, where results differ from rs7-shared, logging with and without
      SQLite

### H. Check
- [x] H1. `npx tsc --noEmit` passes, and an app that uses only the components or only
      `write_logging` does not need `expo-sqlite`
- [x] H2. Temporary script on the PC, not kept: every function and the schema runner against a real
      SQLite database (Node's built-in one standing in for `expo-sqlite`), including a failing step,
      a second start and a version change. The phone itself is tested in the first app

## Changes
### package.json, package-lock.json
- `expo-sqlite` ~58.0.20 as an optional peer and dev dependency; 12 new exports

### src/tables/db.ts
- New, from rs7-shared's: `sql()` and its `query`, with the same trace and failure logging. No routing.
  Turns `$1` into `?1` outside quoted text, and arrays into JSON text

### src/tables/db_start.ts, schema_run.ts
- New: opens the database file, creates the package's tables, clears the log on a new app version
  and runs new schema steps, each in its own transaction. Only `db_start.ts` imports `expo-sqlite`

### src/tables/structures.ts
- New, from rs7-shared's: the types the table functions use, plus `SchemaStep`

### src/tables/tableGeneric/
- New, from rs7-shared `4c92e4f`: the eight table functions and four helpers. Differences: no cache;
  `COUNT(*) AS count`; `ARRAY_OVERLAP` through `json_each`
- `write_logging`: 'I' only in the test build; without an open database it prints to the console

### CONSUMING_PROJECTS.md
- Installing `expo-sqlite`, starting the database, schema steps, table functions, differences from
  Postgres, logging

### Checked on the PC
- 55 checks against a real SQLite database passed (Node's built-in SQLite in place of
  `expo-sqlite`; temporary, not kept): every function and operator, logging in both builds, a second
  start, a version change, a failing step and its retry. Not yet run on a phone

## Testing
- [ ] In this project, run `npx tsc --noEmit`: no errors
- [ ] Read the Database and Logging sections of `CONSUMING_PROJECTS.md`
- [ ] First app with a database, after a new Android build: it starts, and its tables work
- [ ] Close and reopen the app: the data is still there
- [ ] Update the app to a new version with one more schema step: the data is kept and the new
      table or column is there
- [ ] An app without `expo-sqlite` still builds and starts, and `write_logging` prints to the console

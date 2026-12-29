# PLAN_attach-database — rs7-shared-native

## Title
db_attach, db_detach and db_isAttached: query a downloaded SQLite file

Requested by rs7-bridge-tracker-native, which downloads a ready-made SQLite file and wants to query it
through this package's table functions. rs7-bridgequiz-native could use the same.

Agreed with the user, 2026-12-30:
- A missing file must fail. SQLite creates an empty one and reports success, so `db_attach` detaches
  a file that has no tables and returns `ok: false`. The 0-byte file is left behind
- ATTACH does work in a transaction in the bundled SQLite (3.53.3); DETACH fails in one that has read
  the file. The guide says to do neither in a transaction, with that reason
- The alias is bound like the path, and still limited to letters, digits and `_`
- The attached file is not read only: a warning in the guide

## Plan
- [x] `src/tables/db.ts`: the list of attached aliases (lower case, as SQLite ignores case)
- [x] `src/tables/db_attach.ts`: `db_attach({ path, alias, caller })`, a `TableResult<null>`
- [x] `src/tables/db_detach.ts`: `db_detach({ alias, caller })`, a `TableResult<null>`; an alias that
  isn't attached is ok
- [x] `src/tables/db_isAttached.ts`: `db_isAttached(alias)`, a boolean
- [x] `package.json`: the three export paths
- [x] `CONSUMING_PROJECTS.md`: the imports, and a section under Database
- [x] Prettier on the changed source files, then `npx tsc --noEmit`

## Changes
### src/tables/db_attach.ts, db_detach.ts, db_isAttached.ts
- New. Attach and detach run through `sql()`, so they are logged like the table functions, and return
  a `TableResult<null>`. An attached file without tables is detached again and reported as a failure
- Tried on the PC against real SQLite (Node's): a `file://` URI with `%20`, reading a table, an alias
  already attached, detach and detach again, replacing the file, a detach refused in a transaction,
  a missing file, a file that isn't a database, a bad alias, and before `db_start`

### src/tables/db.ts
- `attachedAliases`: the names of the attached files, in lower case

### package.json
- Export paths `./db_attach`, `./db_detach` and `./db_isAttached`

### CONSUMING_PROJECTS.md
- The three imports, and a section "Attaching another SQLite file" under Database

## Testing
In rs7-bridge-tracker-native, once it has this version:
- [ ] Attach the downloaded snapshot after `db_start`: `ok` is true, and a `table_fetch` on one of its
  tables returns rows
- [ ] Close and reopen the app: the snapshot attaches again and its data shows
- [ ] Detach, replace the file with a newer snapshot, attach: the new data shows
- [ ] Attach a path that doesn't exist: `ok` is false, "the file is missing or has no tables"
- [ ] In the test build, the owner page's log shows the attach and the queries on the snapshot

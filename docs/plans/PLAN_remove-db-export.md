# PLAN_remove-db-export — rs7-shared-native

## Title
Remove db from what apps can import

## Plan

Agreed with the user 2026-12-29: apps use `db_start` and the table functions, with `table_query` for
any SQL no other function covers. `src/tables/db.ts` itself stays: the table functions use it.

- [x] 1. package.json: remove `./db` from `exports`
- [x] 2. `CONSUMING_PROJECTS.md`: remove the `rs7-shared-native/db` row
- [x] 3. Check: `npx tsc --noEmit` passes, the other exports still import, and `rs7-shared-native/db`
      does not

## Changes
### package.json
- Removed the `./db` export; `src/tables/db.ts` is unchanged and still used inside the package

### CONSUMING_PROJECTS.md
- Removed the `rs7-shared-native/db` row

## Testing
- [ ] In this project, run `npx tsc --noEmit`: no errors
- [ ] In an app using the package: `db_start` and the table functions still import and work

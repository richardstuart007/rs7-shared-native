# PLAN_owner-page-and-log-screen — rs7-shared-native

## Title
Add the owner page and the log screen

## Plan

Part 3. Copied from rs7-shared at commit `812094e`.

Agreed with the user 2026-12-30:

- No cache, so no Cache tab. Session Storage and Routing Maintenance tabs are left out too.
- The log is a list: severity, date, function and table on one line, the message below, everything
  else when tapped. Filters sit in a panel above it.
- The owner page works in the live app and the test build. Normal users are kept out by having no
  link to it: it opens with a long press on the app's name in the top bar. No passcode. `OwnerLayout`
  is not copied.
- Truncate Logging button, with a confirmation. The user approved this as a second exception to the
  "no destructive SQL in code" rule, for `xlg_logging` only.
- The web's values: 40 rows per page (10, 20, 40, 100), 2000 ms wait after typing in a filter,
  messages cut at 200 characters.

| rs7-shared | Here | Left out or changed |
|---|---|---|
| `OwnerTableLogging` | `./OwnerTableLogging` | no DbKey, no `initialRows`/`initialTotalPages` (server only); its own reads are not logged |
| `action_truncateLogging` | internal | `table_delete`; ids carry on instead of restarting at 1 |
| `OwnerPage` | `./OwnerPage` | no `persistKey` |
| `fetchFiltered`, `fetchTotalRows` | same names | no cache, `joins` or `distinctColumns` (`DISTINCT ON` is Postgres only); new `noLog` |
| `MyButton`, `MyInput`, `MyTab` | same names | colours and fonts are props instead of classes |
| `MyInputNumeric` | same name | whole numbers only; no min, max or decimals |
| `MyPopup` | same name | no `closeOnBackdropClick`; the phone's back button closes it |
| `MyConfirmDialog` | same name | no `line1`–`line6` |
| `MyPaginationFooter` | same name | two lines instead of one |
| `MyPagination`, `MySelectRows` | internal, used by the footer | rows per page are buttons, not a dropdown |

- [x] 1. `structures`: add `Filter`; add `fetchFiltered` and `fetchTotalRows`
- [x] 2. The controls: `MyButton`, `MyInput`, `MyInputNumeric`, `MyTab`, `MyPopup`,
      `MyConfirmDialog`, `MyPagination`, `MySelectRows`, `MyPaginationFooter`, and their constants
- [x] 3. `OwnerPage`, `OwnerTableLogging`, `action_truncateLogging`
- [x] 4. `AppBar`: optional `onTitleLongPress`
- [x] 5. `package.json` exports and `CONSUMING_PROJECTS.md`, including the route file an app adds
- [x] 6. Check: Prettier, `npx tsc --noEmit`, the paging functions against real SQLite, every new
      export imports

## Changes
### src/tables/structures.ts, src/tables/tableGeneric/table_pages/
- New type `Filter`; new `fetchFiltered` and `fetchTotalRows` for paged lists, on the package's own
  `buildWhereClause`

### src/components/
- New `MyButton`, `MyInput`, `MyInputNumeric`, `MyTab`, `MyPopup`, `MyConfirmDialog`,
  `MyPaginationFooter`; `MyPagination` and `MySelectRows` are used only by the footer
- `AppBar`: optional `onTitleLongPress`; without it the bar works as before

### src/UI/
- New `OwnerPage`, `OwnerTableLogging` and `action_truncateLogging`
- Level 0 can be filtered on, which rs7-shared's screen ignores
- A failed truncate shows its error, which rs7-shared's screen doesn't

### src/constants.ts
- Constants for the above. Sizes chosen for tapping with a finger: buttons, inputs and tabs 36 high
  (rs7-shared's are 24 on a small screen), page numbers 32, popup close button 44. The popup darkens
  the screen behind it, which rs7-shared's doesn't

### package.json, CONSUMING_PROJECTS.md
- Exports and guide, including the route file and long press an app adds

## Testing
- [ ] In this project, run `npx tsc --noEmit`: no errors
- [ ] In an app with the database, add the route and the long press from the guide's "Owner page"
- [ ] Press and hold the app's name: the owner page opens with the log, newest first
- [ ] Tap a row: the full entry shows; the phone's back button closes it
- [ ] Type in a filter: the list updates about 2 seconds after you stop
- [ ] Change the page and the rows per page
- [ ] Tap Truncate Logging: No keeps the log, Yes empties it (one row for the delete stays in the
      test build)
- [ ] The page numbers fit across the phone, and the last row clears the navigation bar

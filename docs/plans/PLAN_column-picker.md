# PLAN_column-picker — rs7-shared-native

## Title
Column picker: MyColumnPicker and useHiddenColumns

## Decisions
The user, 2027-01-01: "use the same as shared", meaning rs7-shared's plan for the same feature.

Taken from shared:
- **D1 Where the choice is saved:** each table's own JSON list of hidden keys, under the exact key the
  app passes (`storageKey`). On web that is localStorage, as in shared. On a phone there is no
  localStorage, so it is a small file of that name in the app's document folder. This replaces the
  first proposal of one file for every table, so no file name constant is needed.
- **D2 Names:** the hook returns `{ hiddenKeys, setHiddenKeys, loaded }`, and lives in
  `src/components/useHiddenColumns.ts`.
- **D3 Highlight colour:** new constant `MyColumnPicker_highlightDftColor = '#BFDBFE'` (shared's is
  `MyColumnPicker_highlightDftClass`, the same colour).
- **D4 The button's text:**
  - nothing hidden: "Columns"
  - columns hidden, none with a filter on: "Columns · 3 hidden"
  - hidden columns with a filter on: "Columns · 1 hidden filter on", "Columns · 2 hidden filters on".
    The number counts only those columns, and this replaces the plain hidden count
- **D5 Saved keys that match no current column:** ignored in the count and the button's text. They stay
  saved until "Show all", which clears everything.

Native only, not covered by shared's plan (agreed with #code, 2027-01-01):
- **D6 "Show all":** at the top of the popup's list. It scrolls away with a long list, because pinning
  it would need a change to MyPopup.
- **D7 Row height:** 44, reusing `MySelect_rowMinHeight`. Only the switch and its text take the tap,
  not the few points above and below, because MyToggle has no size prop.

Different from shared, on purpose:
- Overrides are `highlightColor` and `fonts` only, as the user's brief says. Shared's class overrides
  for the button, popup, row, label and "Show all" have no equivalent here.
- No demo tab: this package has no test page.

## Checked
- expo-file-system 58.0.18 (installed), types and Android source: `write()`, `move()`, `copy()` and
  `text()` return Promises. `delete()`, `create()` and `rename()` don't. `write()` creates a missing
  file.
- expo-file-system does nothing on web, so web needs its own branch. Bridge-tracker has web.
- Both apps already have expo-file-system, so neither needs a new Android build for this.
- MyPopup: the content scrolls and the × stays in place. By calculation, about 10 rows show at once on
  a 640-high screen. Not tried on a phone.

## Design

### MyColumnPicker (default export, `src/components/MyColumnPicker.tsx`)

| Prop | Type | Notes |
|---|---|---|
| `columns`* | `ColumnPickerItem[]`, `{ key, label, isFiltering? }` | type exported |
| `hiddenKeys`* | `string[]` | |
| `onChange`* | `(hiddenKeys: string[]) => void` | called on every tap |
| `highlightColor` | `string` | defaults to D3 |
| `fonts` | `AppFonts` | defaults to `App_dftFonts` |

- MyButton opens a MyPopup: "Show all", then one MyToggle per column, in the app's column order. On
  means shown. Tapping the label also flips the switch.
- A column with `isFiltering` has the highlight behind its row, and its text is
  "<label> · filter on", so a screen reader says it too.
- Every column can be hidden.

### useHiddenColumns (named export, `src/components/useHiddenColumns.ts`)
`useHiddenColumns(storageKey: string)` returns `{ hiddenKeys, setHiddenKeys, loaded }`.

- One key per table. It is also the file's name, so letters, digits, `_`, `-` and `.` only, starting
  with `rs7_`.
- Missing, unreadable or invalid data means every column shows; unreadable and invalid are logged.
- A choice made before the read finishes is kept: the read never replaces it.
- If `storageKey` changes, `loaded` goes back to false until the new key has been read.
- Saves run one after another, and a read waits for them, so two quick saves end with the last choice.
- A failed save is logged; the choice lasts while the table is on screen.
- If the app is stopped in the middle of a save, that table's file may be unreadable and it shows every
  column again. Other tables are unaffected.

## Plan
- [x] `src/constants.ts`: add `MyColumnPicker_highlightDftColor` and its header line
- [x] `src/components/useHiddenColumns.ts`: the hook and its reading and saving
- [x] `src/components/MyColumnPicker.tsx`: the button and popup
- [x] `src/files/file_download.ts`: comment only. Its header says it is the only file that imports
  expo-file-system; name `useHiddenColumns.ts` too
- [x] `.claude/CLAUDE.md`: the same correction to the expo-file-system rule
- [x] `package.json`: exports `./MyColumnPicker` and `./useHiddenColumns` (no dependency changes)
- [x] `CONSUMING_PROJECTS.md`: imports table, constants table, expo-file-system also needed for
  `useHiddenColumns`, and a section for both with an example connecting them to an app's table, the
  need to draw the table from one column list, one key per table, and when to use this rather than
  MySelectMulti with `untickFromAll`
- [x] Prettier and `npx tsc --noEmit`
- [x] Write the note for each app: `#reinstall`, then its own plan to connect the picker

## Changes
### src/constants.ts
- New `MyColumnPicker_highlightDftColor`, `#BFDBFE`
### src/components/useHiddenColumns.ts (new)
- The hook, with its reading and saving: a file on a phone, localStorage on web. Reads and saves share
  one queue, so a read never meets a half-written file
### src/components/MyColumnPicker.tsx (new)
- The button and popup, from MyButton, MyPopup and MyToggle
- "Show all" is faded when nothing is hidden
### src/files/file_download.ts
- Header comment only: useHiddenColumns.ts imports expo-file-system too
### package.json
- Exports `./MyColumnPicker` and `./useHiddenColumns`
### CONSUMING_PROJECTS.md
- Both items: imports, constant, expo-file-system, a section with an example, and a pointer from
  MySelectMulti's `untickFromAll`
### Project instructions (local only)
- The expo-file-system rule names both files
### Checks
- Prettier and `npx tsc --noEmit` pass. Nothing has been run in an app yet

## Note for each app
For rs7-bridge-tracker-native and rs7-chess-native, each in its own session, once this is on GitHub:

1. `#reinstall`, to get this version. No new dependency and no new Android build: the app already has
   expo-file-system.
2. Read "MyColumnPicker, useHiddenColumns" in `node_modules/rs7-shared-native/CONSUMING_PROJECTS.md`.
3. Plan, for each table that gets the picker:
   - a storage key constant, starting with `rs7_` and the app's code, one per table
   - one list of columns that the headings, filter row and body cells are all drawn from
   - `isFiltering` for each column that has a filter
   - which column takes the spare width when the usual one is hidden
   - MyColumnPicker above the table, outside it, and the table drawn only when `loaded`
4. Bridge-tracker: `HIGHLIGHT_COLOR` is the same `#BFDBFE`. Decide whether its filter boxes use
   `MyColumnPicker_highlightDftColor` instead. Don't delete it without checking its other uses.

## Testing
In the first app that connects it, after that app's `#reinstall`:
- [ ] Tap "Columns": the popup lists every column, all on, and "Show all" is faded
- [ ] Turn one off: the column goes at once and the button says "Columns · 1 hidden"
- [ ] Turn them all off: the button is still there, and "Show all" brings every column back
- [ ] Set a column's filter: its row is pale blue and says "filter on". Hide it: the button says
  "Columns · 1 hidden filter on" and the rows are still filtered
- [ ] Hide columns, close the app fully and open it again: they are still hidden and don't flash up first
- [ ] Hide a column in one table: another table is unchanged
- [ ] Tap several switches quickly, then close and open the app: the last state is kept
- [ ] On a small phone with many columns: the list scrolls and "Show all" is easy to reach
- [ ] Bridge-tracker on web: the choice is still there after the page reloads

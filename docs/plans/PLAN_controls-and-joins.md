# PLAN_controls-and-joins — rs7-shared-native

## Title
New and improved controls, and joins, from the audit against rs7-shared

## Plan

Agreed with the user 2026-12-30, step by step, from an audit of this package against rs7-shared.
Built in one go, because testing on a phone needs a commit and a build each time.

**What an app sees without changing anything:** the owner page's buttons and rows work on the first
tap with the keyboard open, and its filters start closed; text boxes grow with very large phone text.
Everything else is a new component or an optional prop that is off by default.

### A. Constants — `src/constants.ts`
Existing values are unchanged. `MyInput_height` keeps its name but becomes the minimum height.

| New constant | Value |
|---|---|
| `MySelect_dftBorderColor` | `#3b82f6`, as MyInput |
| `MySelect_height` (minimum) | 36, as MyInput |
| `MySelect_rowMinHeight` (tap height of a choice) | 44 |
| `MyInputNumeric_errorBorderColor` | `#ef4444` |
| `MyToggle_dftActiveColor` | `#2563eb` |
| `MyTextarea_dftRows` | 3 |
| `MyTextarea_rowHeight` (added while coding: the height of one row) | 20 |
| `MyLoadingMessage_dftColor` | `#2563eb` |
| `MyHelp_dftBackgroundColor` | `#eff6ff` |
| `MyHelp_color` (outline and text of the "?") | `#2563eb` |
| `MyHelp_size` / `MyHelp_tapSize` | 24 / 44 |

- [x] A1. Add the constants. A disabled control fades to 0.5, as MyButton does

### B. Keyboard: buttons work on the first tap
- [x] B1. `MyScreenScroll` and `MyPopup`: optional `keyboardShouldPersistTaps`, passed to their
      ScrollView; left out, they behave as now
- [x] B2. `OwnerPage`: always `'handled'`

### C. Changed controls
- [x] C1. `MyPopup`: optional `closeOnBackdropClick`, default false; a tap inside the panel never closes
      it
- [x] C2. `MyInput`: optional `disabled` (no typing, faded, told to the screen reader); the height is a
      minimum, so it grows with large text
- [x] C3. `MyInputNumeric`: optional `decimals` (default whole numbers, as now), `min`, `max`.
      With `decimals`, the keyboard has a decimal point, and the number is shown to that many places on
      leaving the box. Outside `min`/`max` the outline is red; the number is still passed on. No
      `clampOnBlur`: a button tapped with the keyboard open does not leave the box first, so the
      app could save the uncorrected number
- [x] C4. `MyConfirmDialog`: optional `line1` to `line6`, black, below the red line
- [x] C5. `MyTab`: optional `disabled`
- [x] C6. `MyListBox`: optional `collapsible` (default false; needs a `heading`) and `defaultOpen`
      (default true). Tapping the heading opens and closes it

### D. New controls — default exports, except as in rs7-shared
- [x] D1. `MySelectBox`, internal: the label, the box with ▾, the popup (`closeOnBackdropClick`,
      `'handled'`), the search box and the rows, used by both dropdowns
- [x] D2. `MySelect` (default export): `label?`, `options` (strings or `{ value, label }`), `value`,
      `onChange(value)`, `disabled?`, `includeBlank?`, `searchEnabled?` (default false), `borderColor?`,
      `fonts?`. The current choice is ticked; choosing one closes the popup. Searching only shortens
      the list and never changes the choice. A value not in the options shows an empty box
- [x] D3. `MySelectMulti` (default export): `label?`, `options`, `selected`, `onChange(values)`,
      `selectAllLabel?` (default 'All'), `disabled?`, `searchEnabled?`, `borderColor?`, `fonts?`.
      Stays open while choosing. The box shows "All" when none or every option is selected, else
      "2 selected". The "All" row always means every choice, also while searching, when it stays
      visible. Tapping it unticks every other row, so only "All" is ticked; `onChange` gets every
      value, as in rs7-shared. Tapping one choice then unticks "All" and leaves just that one.
      Choices stay in place. No minimum or maximum
- [x] D4. `isSelectionFiltering`, `serializeSelection`, `SELECTION_ALL`: copied from rs7-shared
- [x] D5. `MyToggle`: `value`, `onChange(value)`, `label?` (tapping it works too), `disabled?`,
      `activeColor?`, `fonts?`, on React Native's Switch
- [x] D6. `MyTextarea`: `value`, `onChangeText`, `rows?` (starting height, default 3; it grows),
      `disabled?`, `borderColor?`, `fonts?`, and the other TextInput props except `style`
- [x] D7. `MyLoadingMessage`: `message1?` (default 'Please wait...'), `message2?`, `color?`, `fonts?`,
      with React Native's turning circle
- [x] D8. `MyHelp`: a blue-outlined "?" that opens a popup. `title?`, `text?` or `items?`
      (`{ heading, body }`; `text` wins), `label?` (default '?'), `backgroundColor?`, `fonts?`. The
      screen reader says "Help" and the title

### E. Owner page
- [x] E1. `OwnerTableLogging`: the Filters box is collapsible and starts closed; its heading shows how
      many filters are in use, e.g. `Filters (2)`

### F. Joins
- [x] F1. `structures`: type `JoinParams`, copied
- [x] F2. `table_fetch_join`, copied without the cache (`skipCache` accepted, does nothing)
- [x] F3. `fetchFiltered` and `fetchTotalRows`: optional `joins`, as in rs7-shared; calls without it
      build the same SQL as now

### G. Exports and guide
- [x] G1. `package.json` exports: `MySelect`, `MySelectMulti`, `isSelectionFiltering`, `MyToggle`,
      `MyTextarea`, `MyLoadingMessage`, `MyHelp`, `table_fetch_join`
- [x] G2. `CONSUMING_PROJECTS.md`: all of the above; pass `keyboardShouldPersistTaps='handled'` on pages
      with inputs; in a confirm dialog's `onConfirm`, close the dialog first, then do the work

### H. Check
- [x] H1. Prettier and `npx tsc --noEmit`
- [x] H2. Temporary script on the PC, not kept: joins in the three functions against a real SQLite
      database, and calls without joins give the same SQL as before

### Left out, agreed
`MySelectTable`, `MyCheckbox`, `MyHourGlass`, `MyHelpField`, `MyHelpStep`, `useLazyFetch`, `persistKey`,
`storageKey`, `clampOnBlur`, `minSelected`/`maxSelected`, `distinctColumns`, and a test page (it would
need the same commit and build to see). All-or-nothing saving is left out until an app needs it, as a
plan of its own.

## Changes

### src/constants.ts
- The constants in the table above; `MyInput_height` is now a minimum

### src/components/MyScreenScroll.tsx, MyPopup.tsx
- Optional `keyboardShouldPersistTaps`; `MyPopup` also has `closeOnBackdropClick`

### src/components/MyInput.tsx, MyInputNumeric.tsx
- `disabled`, and room for large text; `decimals`, `min` and `max` for numbers

### src/components/MyConfirmDialog.tsx, MyTab.tsx, MyListBox.tsx
- `line1` to `line6`; `disabled`; `collapsible` and `defaultOpen`

### src/components/MySelectBox.tsx, MySelect.tsx, MySelectMulti.tsx, isSelectionFiltering.ts
- New dropdowns, sharing `MySelectBox` (internal). `isSelectionFiltering.ts` is an exact copy of
  rs7-shared's

### src/components/MyToggle.tsx, MyTextarea.tsx, MyLoadingMessage.tsx, MyHelp.tsx
- New. On Android the larger tap area of the "?" stops at the edge of the row it is in

### src/UI/OwnerPage.tsx, OwnerTableLogging.tsx
- Buttons and rows work on the first tap with the keyboard open; the filters start closed, with the
  number in use in the heading

### src/tables/structures.ts, src/tables/tableGeneric/
- New `table_fetch_join` and type `JoinParams`; `joins` in `fetchFiltered` and `fetchTotalRows`

### package.json, CONSUMING_PROJECTS.md
- Eight new exports; the guide covers all of the above

### Checked on the PC
- Prettier and `npx tsc --noEmit` pass. A temporary script, not kept, passed: the joins against a real
  SQLite database, unchanged SQL without joins, and the logic of the number box and the dropdowns.
  Nothing has been seen on a phone yet

## Testing
After a build of an app that uses the new version:
- [ ] Owner page: the Filters box starts closed; tap it to open; type in a filter, close the box, and
      the heading shows `Filters (1)`
- [ ] Owner page: with the keyboard open, one tap on a log row opens it
- [ ] Existing screens and text boxes look the same as before
- [ ] MySelect: a tap opens the choices with the current one ticked; choosing one closes them; a tap
      outside and the back button close them with no change
- [ ] MySelect with the search box: typing shortens the list, and one tap chooses with the keyboard
      open. Can the lower choices still be reached with the keyboard open?
- [ ] MySelectMulti: stays open; "All" unticks the rest; one choice after that unticks "All"; "All" stays
      visible while searching
- [ ] MyInputNumeric with `decimals`: type 4.5 and leave the box: it shows 4.50. Outside `min` or
      `max` the outline is red
- [ ] MyTextarea: starts at 3 lines and grows. Near the bottom of a page, does the keyboard cover it?
- [ ] MyToggle: a tap on the switch or its text changes it
- [ ] MyHelp: the "?" is easy to tap, and its popup closes with a tap outside
- [ ] MyConfirmDialog with extra lines, MyLoadingMessage and a disabled button, box and tab look right
- [ ] With the phone's text size at its largest, the text in the boxes is not cut off
- [ ] table_fetch_join: a list shows columns from both tables

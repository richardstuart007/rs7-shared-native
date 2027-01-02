# rs7-shared-native: guide for consuming apps

The shared package for the rs7 native apps (Expo SDK 58, React Native 0.88, TypeScript). Read the
copy in `node_modules/rs7-shared-native/`, which matches the installed version.

- Use these components and functions instead of a local copy, and never copy one from another app.
- If something here almost fits, ask for a change in rs7-shared-native. Don't work around it locally.

## Install

In the app's `package.json` dependencies:

```json
"rs7-shared-native": "github:richardstuart007/rs7-shared-native"
```

The app's `package-lock.json` holds the exact commit installed, so a later change here reaches the
app only when the package is installed again (`#reinstall` does this).

The app must have these itself (they are peer dependencies): `expo`, `expo-router`,
`expo-constants`, `react`, `react-native`, `react-native-safe-area-context`.

Only an app that wants a database on the phone also installs `expo-sqlite` (an optional peer):

```
npx expo install expo-sqlite
```

It is native code, so the app needs a new Android build after adding it.

Only an app that uses `file_download` or `useHiddenColumns` also installs `expo-file-system` (an
optional peer, native code too):

```
npx expo install expo-file-system
```

## Imports

Only the exports marked "default" are imported without braces. All the others, types included, need them:

```tsx
import MyPopup from 'rs7-shared-native/MyPopup'
import { MyButton } from 'rs7-shared-native/MyButton'
```

| Import | Export |
|---|---|
| `rs7-shared-native/MyAppBar` | default `MyAppBar` |
| `rs7-shared-native/MyBlueBox` | default `MyBlueBox` |
| `rs7-shared-native/MyListBox` | default `MyListBox` |
| `rs7-shared-native/MyListRow` | default `MyListRow`, type `MyListRowResult` |
| `rs7-shared-native/MyButton`, `/MyInput`, `/MyInputNumeric`, `/MyTab`, `/MyTextarea`, `/MyToggle`, `/MyLoadingMessage` | the component of that name |
| `rs7-shared-native/MySelect` | default `MySelect`, type `MySelectOption` |
| `rs7-shared-native/MySelectMulti` | default `MySelectMulti` |
| `rs7-shared-native/isSelectionFiltering` | `isSelectionFiltering`, `serializeSelection`, `SELECTION_ALL` |
| `rs7-shared-native/MyColumnPicker` | default `MyColumnPicker`, type `ColumnPickerItem` |
| `rs7-shared-native/useHiddenColumns` | `useHiddenColumns` (needs `expo-file-system`) |
| `rs7-shared-native/MyHelp` | `MyHelp`, type `HelpItem` |
| `rs7-shared-native/MyConfirmDialog` | `MyConfirmDialog`, type `ConfirmDialogInt` |
| `rs7-shared-native/MyPaginationFooter` | default `MyPaginationFooter` |
| `rs7-shared-native/MyPopup` | default `MyPopup` |
| `rs7-shared-native/OwnerPage` | default `OwnerPage` |
| `rs7-shared-native/OwnerTableLogging` | default `OwnerTableLogging` |
| `rs7-shared-native/MyScreenScroll` | default `MyScreenScroll` |
| `rs7-shared-native/MyUpdateBanner` | default `MyUpdateBanner` |
| `rs7-shared-native/appVersion` | `appVersion`, `latestReleaseVersion`, `isNewerVersion` |
| `rs7-shared-native/constants` | every constant named below, types `AppFonts`, `MyButtonSize` |
| `rs7-shared-native/db_start` | `db_start` (needs `expo-sqlite`), type `db_start_Props` |
| `rs7-shared-native/db_attach`, `/db_detach`, `/db_isAttached` | the function of that name |
| `rs7-shared-native/table_fetch`, `/table_fetch_join`, `/table_write`, `/table_update`, `/table_upsert`, `/table_delete`, `/table_count`, `/table_check`, `/table_query` | the function of that name |
| `rs7-shared-native/fetchFiltered`, `/fetchTotalRows` | the function of that name |
| `rs7-shared-native/file_download` | `file_download` (needs `expo-file-system`), type `file_download_Props` |
| `rs7-shared-native/write_logging` | `write_logging` |
| `rs7-shared-native/structures` | types `TableResult`, `Filter`, `JoinParams`, `ColumnValuePair`, `WriteColumnValuePair`, `Comparison_operator`, `TableColumnValuePairs`, `SchemaStep`, `WriteLoggingProps`, `table_Logging` |

These also export the type of their parameters, as `<function>_Props`: `db_attach`, `db_detach`,
`table_fetch`, `table_fetch_join`, `table_query`, `fetchFiltered` and `fetchTotalRows`.

## Constants and overrides

The defaults live in this package. To override one, put a constant in the app's own
`src/constants.ts` and pass it in as the prop. Don't redefine a default the app doesn't change.

The main colours are in the first table. Every other size, colour and space a component lets the app change
is under [Look props](#look-props).

```tsx
<MyAppBar title={APP_NAME} showBack={showBack} isTestBuild={TEST_BUILD} backgroundColor={APP_BAR_COLOR} />
<MyListBox borderColor={APP_BAR_COLOR}>{rows}</MyListBox>
```

| Constant | Default | Override with |
|---|---|---|
| `App_dftFonts` | Source Sans 3 names (below) | `fonts` on each component with text |
| `MyAppBar_dftBackgroundColor` | `#1F4D3A` | MyAppBar `backgroundColor` |
| `MyAppBar_testDftBackgroundColor` | `#8B1E1E` | MyAppBar `testBackgroundColor` |
| `MyBlueBox_dftBackgroundColor` | `#BFDBFE` | MyBlueBox `backgroundColor` |
| `MyBlueBox_dftAccentColor` | `#1d4ed8` | MyBlueBox `accentColor` |
| `MyListBox_dftBorderColor` | `#1F4D3A` | MyListBox `borderColor` |
| `MyListBox_dftBackgroundColor` | `#E3EDE6` | MyListBox `backgroundColor` |
| `MyListBox_headingDftColor` | `#166534` | MyListBox `headingColor` |
| `MyListRow_dftBackgroundColor` | `#FFF4CC` | MyListRow `backgroundColor` |
| `MyButton_dftBackgroundColor` | `#3b82f6` | MyButton `backgroundColor` |
| `MyButton_dftSize` | padding 0 / 14, font 14, `minHeight` 36 | MyButton `size` |
| `MyColumnPicker_highlightDftColor` | `#BFDBFE` | MyColumnPicker `highlightColor` |
| `MyInput_dftBorderColor` | `#3b82f6` | MyInput, MyInputNumeric, MyTextarea `borderColor` |
| `MyTextarea_dftRows` | 3 | MyTextarea `rows` |
| `MySelect_dftBorderColor` | `#3b82f6` | MySelect, MySelectMulti `borderColor` |
| `MyToggle_dftActiveColor` | `#2563eb` | MyToggle `activeColor` |
| `MyLoadingMessage_dftColor` | `#2563eb` | MyLoadingMessage `color` |
| `MyHelp_dftBackgroundColor` | `#eff6ff` | MyHelp `backgroundColor` |
| `MyPaginationFooter_dftBackgroundColor` | `#fef9c3` | MyPaginationFooter `backgroundColor` |
| `MyPopup_dftBackgroundColor` | `#ffffff` | MyPopup `backgroundColor` |
| `MyTab_dftActiveColor` | `#2563eb` | MyTab `activeColor` |
| `MyScreenScroll_dftGap` | 10 | MyScreenScroll `gap` |
| `MyUpdateBanner_dftBackgroundColor` | `#1d4ed8` | MyUpdateBanner `backgroundColor` |

### Look props

All optional. **The default of each is the constant `<Component>_<propName>`**, e.g. `MyPopup_overlayColor`.
Sizes are numbers. Left out, the component looks as it always has.

| Component | Prop and default |
|---|---|
| MyAppBar | `height` 44, `titleFontSize` 18, `textColor` white (title and arrow) |
| MyBlueBox | `textColor` black, `titleFontSize` 20, `titleLineHeight` 28, `fontSize` 14 (label and detail), `buttonTextColor` white, `paddingVertical` 10, `paddingHorizontal` 14 |
| MyListBox | `headingFontSize` 16, `gap` 10 (between rows), `padding` 12, `borderRadius` 8, `borderWidth` 2 |
| MyListRow | `titleFontSize` 14, `detailFontSize` 14, `textColor` black, `resultFontSize` 13, `resultBackgroundColor` white, `paddingVertical` 12, `paddingHorizontal` 14 |
| MyButton | `textColor` white, `borderRadius` 6; its sizes are in `size` |
| MyInput, MyInputNumeric | `height` 36, `fontSize` 14, `textColor` black, `backgroundColor` white, `paddingHorizontal` 8. MyInputNumeric uses the `MyInput_` constants |
| MyInputNumeric | `errorBorderColor` `#ef4444` |
| MyTextarea | `rowHeight` 20, and `fontSize`, `textColor`, `backgroundColor`, `paddingHorizontal` as MyInput |
| MySelect, MySelectMulti | `height` 36, `fontSize` 14 and `textColor` black (box and choices), `backgroundColor` white (box), `labelFontSize` 14, `labelColor` black, `popupBackgroundColor` white |
| MySelectMulti | `allRowBorderColor` `#d1d5db`, the line under the "All" row |
| MyToggle | `inactiveColor` `#d1d5db`, `thumbColor` white, `fontSize` 14, `textColor` black, `gap` 12 |
| MyColumnPicker | `buttonColor` and `buttonSize` as MyButton, `popupBackgroundColor` white, `activeColor` `#2563eb`, `fontSize` 14 |
| MyLoadingMessage | `spinnerSize` `'large'` (or `'small'`; a number works on Android only), `fontSize` 14, `textColor` black, `gap` 10, `padding` 12 |
| MyHelp | `color` `#2563eb` (button and title), `size` 24 and `buttonFontSize` 13 (button), `titleFontSize` 16, `fontSize` 14, `textColor` black, `gap` 10 |
| MyTab | `inactiveTextColor` `#4b5563`, `minHeight` 36, `fontSize` 14, `paddingHorizontal` 10. For `'pill'` only: `pillActiveTextColor` white, `pillBackgroundColor` white, `pillBorderColor` `#d1d5db` |
| MyPopup | `overlayColor` 40% black, `closeButtonColor` `#6b7280`, `maxHeight` `'85%'`, `maxWidth` `'100%'`, `borderRadius` 8, `contentPadding` 16 |
| MyConfirmDialog | `backgroundColor` and `maxWidth` as MyPopup, `warningColor` `#dc2626`, `yesButtonColor` `#ef4444`, `noButtonColor` and `buttonSize` as MyButton, `titleFontSize` 18, `fontSize` 14, `textColor` black, `gap` 8, `buttonsGap` 24, `buttonsMarginTop` 8 |
| MyPaginationFooter | `padding` 8, `gap` 8, `borderRadius` 8, `totalRowsFontSize` 13, `totalRowsColor` `#374151`, `activeColor` `#2563eb`, `cellSize` 32, `cellFontSize` 13 |
| MyScreenScroll | `padding` 16 |
| MyUpdateBanner | `textColor` white, `fontSize` 15, `paddingVertical` 12, `paddingHorizontal` 14 |
| OwnerPage | `activeColor` `#2563eb`, `tabBarBorderColor` `#e5e7eb` |
| OwnerTableLogging | `popupBackgroundColor` `#fce7f3`, `selectedRowColor` `#dbeafe`, `truncateButtonColor` `#ef4444` |

- `height` and `minHeight` are minimums: large text makes the control taller. MyAppBar's is exact; keep it
  at 44 or more, as it is also the size of the back arrow's tap area.
- Change MyBlueBox's `titleLineHeight` with its `titleFontSize`, and MyTextarea's `rowHeight` with its
  `fontSize`, or the letters are cut off or far apart.
- MyPaginationFooter's `cellSize`: over 32, the page numbers no longer fit across a small phone.

These constants have no prop:

- Sizes: `MyAppBar_maxTextScale` (how far the title grows with the phone's text size), `MyBlueBox_buttonHeight`,
  `MyPopup_closeButtonSize`, `MySelect_rowMinHeight`, `MyHelp_tapSize`
- The log page: `OwnerTableLogging_filterDebounceMs`, `_msgTruncateLen`, `_rowsOptions`, `_rowsPerPage`
- The source of other defaults: `MyAppBar_dftHeight`, `MyButton_minHeight`, `MyPagination_activeColor`,
  `MyPagination_cellSize`

### Fonts

The app loads the font; this package only names it. With the defaults, the app's root layout must
load `SourceSans3_400Regular`, `SourceSans3_700Bold` and `SourceSans3_700Bold_Italic` from
`@expo-google-fonts/source-sans-3` with `useFonts` (expo-font). For another font, load it and pass
`fonts={{ regular, bold, boldItalic }}`. Each style is its own family, so never add `fontWeight` or
`fontStyle`.

## Components

Props marked * are required. Each component also takes its [look props](#look-props), which are not repeated
here.

### MyAppBar
The app's top bar, set as the navigator's `header`. The back arrow uses Expo Router.

- `title`*: string, usually the app's name
- `showBack`*: boolean, shows the back arrow
- `isTestBuild`*: boolean; pass the app's `TEST_BUILD`. True gives the test colour
- `onTitleLongPress`: called when the title is pressed and held; see [Owner page](#owner-page)
- `backgroundColor`, `testBackgroundColor`, `fonts`

### MyBlueBox
Light blue box naming what is open. Not tappable itself: wrap it in a `Pressable`.

- `title`*: string, bold, wraps
- `label`: small text before the title; `buttonLabel`: button after it; `detail`: second line
- `backgroundColor`, `accentColor`, `fonts`

### MyListBox
Outlined box around a list of rows.

- `children`*: the rows
- `heading`: string, bold title at the top
- `collapsible`: tapping the heading closes and opens the box; needs a `heading`. `defaultOpen`: true
  unless changed. Closing removes the rows from the screen, so keep what the user types in the screen's
  own state
- `borderColor`, `backgroundColor`, `headingColor`, `fonts`

### MyListRow
One row in a MyListBox, tappable when given `onPress`.

- `title`*: string, one line, cut with "…"
- `detail`*: string, the line below
- `onPress`: tap on the row; without it the row is not tappable
- `result`: `MyListRowResult`, `{ text, color }`, a badge at the right
- `backgroundColor`, `fonts`

### MyButton
- `children`*: string, the button's text
- `onPress`*; `disabled`: faded, ignores taps
- `disabledBackgroundColor`: string, a disabled button's colour, solid instead of faded
- `size`: `MyButtonSize`, `{ paddingVertical, paddingHorizontal, fontSize, minHeight? }`. Without
  `minHeight` there is no minimum. This package never looks at the screen size: an app that wants
  another size on a tablet chooses it and passes it in
- `backgroundColor`, `fonts`

### MyInput, MyInputNumeric, MyTextarea
- MyInput: `value`* string, `onChangeText`*
- MyInputNumeric: `value`* number or `''`, `onChange`* gives a number, or null when emptied. 0 or more
  - `decimals`: the most digits after the point, and how many are shown when not typing. Without it,
    whole numbers only
  - `min`, `max`: outside them the outline is red, but the number is still passed on. **Check them
    again when saving**
- MyTextarea, for several lines: `value`* string, `onChangeText`*, `rows` (starting height). It grows
  with the text
- All: `disabled`, `borderColor`, `fonts`, and the other `TextInput` props except `style`. MyInputNumeric
  sets `keyboardType` itself and ignores yours; MyTextarea doesn't take `multiline` or `numberOfLines`
- **On a page with inputs, pass `keyboardShouldPersistTaps='handled'`** to its MyScreenScroll or MyPopup.
  Otherwise the first tap on a button only closes the keyboard

### MySelect
A dropdown for one choice. The choices open in a popup.

- `options`*: strings, or `{ value, label }`; `value`* string; `onChange`* gives the value chosen. A `value`
  that is not in `options` shows an empty box
- `label`: text above the box
- `includeBlank`: adds a blank choice, value `''`
- `searchEnabled`: a search box above the choices, for long lists
- `disabled`, `borderColor`, `fonts`

### MySelectMulti
A dropdown for several choices. Stays open while choosing, and passes on each tap at once.

- `options`*: as MySelect; `selected`* string[]; `onChange`* gives all the values now selected
- `selectAllLabel`: 'All' unless changed
- `untickFromAll`: for a "what to show" list, e.g. which columns are shown. When everything (or nothing)
  is selected, every option shows ticked and a tap removes just that one. The last ticked one can't be
  unticked. Off unless given: a tap then leaves only that option. To choose a table's columns, use
  [MyColumnPicker](#mycolumnpicker-usehiddencolumns) instead
- `label`, `searchEnabled`, `disabled`, `borderColor`, `fonts`: as MySelect

Nothing selected and everything selected both show "All" and mean "don't filter". Decide with
`isSelectionFiltering`, not your own check:

```ts
if (isSelectionFiltering(clubs, clubOptions.length)) {
  filters.push({ column: 'pl_club', operator: 'IN', value: clubs })
}
```

To save a selection, save `serializeSelection(selected, options.length)`. It gives `SELECTION_ALL` for
"everything", so an option added later is included when you turn that back into the full list.

### MyColumnPicker, useHiddenColumns
Lets the user choose which columns a table shows. MyColumnPicker is a "Columns" button that opens a popup
with a switch for each column and "Show all". useHiddenColumns remembers the choice after the app is
closed.

MyColumnPicker:

- `columns`*: `ColumnPickerItem[]`, `{ key, label, isFiltering? }`, in the table's order. The app works
  out `isFiltering`: `isSelectionFiltering` for a MySelectMulti, its own check for text or one choice
- `hiddenKeys`*: string[]; `onChange`* gives all the keys to hide, on each tap
- `highlightColor`, `fonts`

`useHiddenColumns(storageKey)` returns `{ hiddenKeys, setHiddenKeys, loaded }`:

- `storageKey`: one per table, a constant starting with `rs7_` and the app's code. It is also a file
  name: letters, digits, `_`, `-` and `.` only
- `loaded`: false until the saved choice has been read. Don't draw the table before that, or hidden
  columns show for a moment

Draw the headings, the filter row and the body cells from **one list of columns**, so they stay lined up:

```tsx
const { hiddenKeys, setHiddenKeys, loaded } = useHiddenColumns(PLAYERS_COLUMNS_KEY)

const pickerColumns = PLAYER_COLUMNS.map(column => ({
  key: column.key,
  label: column.label,
  isFiltering: filteringKeys.includes(column.key)
}))
const shownColumns = PLAYER_COLUMNS.filter(column => !hiddenKeys.includes(column.key))

return (
  <>
    <MyColumnPicker columns={pickerColumns} hiddenKeys={hiddenKeys} onChange={setHiddenKeys} />
    {loaded && <PlayersTable columns={shownColumns} rows={players} />}
  </>
)
```

- **Put the button outside the table.** Every column can be hidden, and the button brings them back.
- **A hidden column's filter stays on.** The popup marks that column "filter on", and the button says
  "Columns · 1 hidden filter on". Otherwise it says "Columns", or "Columns · 3 hidden".
- If the column that takes the spare width is hidden, give that width to the last one shown.
- Use `MyColumnPicker_highlightDftColor` behind the table's own filter boxes, so both match.
- The hidden keys are saved, so a column added later shows. Don't reuse or rename a column's `key`.
- **Not MySelectMulti for this**, even with `untickFromAll`: it can't hide the last column, and has no
  filter mark.

### MyToggle
An on/off switch.

- `value`* boolean, `onChange`* gives the new value
- `label`: text at the left; tapping it works too. Give one: it is also what a screen reader says
- `disabled`, `activeColor`, `fonts`

### MyLoadingMessage
A turning circle with text.

- `message1`: above it, 'Please wait...' unless changed; `message2`: below it
- `color`, `fonts`

### MyHelp
A small "?" button that opens an explanation in a popup.

- `title`: heading in the popup
- `text`: plain text, or `items`: `HelpItem[]`, `{ heading, body }`. `text` is used if both are given
- `label`: the button's text, '?' unless changed
- **Give the row it is in some height**, 44 if possible. The button takes taps from a larger area than it
  shows, but on Android that area stops at the edge of the view it is in
- `backgroundColor`, `fonts`

### MyTab
One tab or choice of a set. The caller holds which is active.

- `children`*: string; `onPress`*; `active`: boolean; `disabled`: faded, ignores taps
- `variant`: `'underline'` (default) for page tabs, `'pill'` for a small choice
- `activeColor`, `fonts`

### MyPopup
Panel over the screen, with a close button. Its content scrolls.

- `isOpen`*, `children`*
- `onClose`*: also called by the phone's back button
- `closeOnBackdropClick`: a tap outside the panel closes it too; off by default
- `keyboardShouldPersistTaps`: pass `'handled'` if it holds inputs
- `backgroundColor`

### MyConfirmDialog
No / Yes question.

- `confirmDialog`*: `ConfirmDialogInt`, `{ isOpen, title, subTitle, onConfirm }`, and
  optional `line1` to `line6` for details. `onConfirm` must close the dialog itself: **close it first,
  then do the work**, or a second tap on "Yes" runs it again
- `setConfirmDialog`*: the state's setter; `fonts`

### MyPaginationFooter
Rows per page, row count and page numbers, for a list read with `fetchFiltered`.

- `totalPages`*, `statecurrentPage`* (from 1), `setStateCurrentPage`*
- `rowsPerPage`*, `setRowsPerPage`*, `rowsOptions`*, `totalRows`*
- `backgroundColor`, `fonts`
- `totalRows` comes from `fetchTotalRows`. Work out `totalPages` from it:
  `Math.max(1, Math.ceil(totalRows / rowsPerPage))`
- **Go back to page 1 when the rows per page change**, in the function passed as `setRowsPerPage`. Otherwise
  the current page may no longer exist, and the list is empty

### MyScreenScroll
The scrolling page a screen is built on. Keeps the last item clear of the phone's navigation bar.

- `children`*: the content
- `gap`: number, space between items
- `keyboardShouldPersistTaps`: pass `'handled'` on a page with inputs, so a button works on the first
  tap while the keyboard is open
- `ref`: `Ref<ScrollViewInstance>`, for screens that scroll themselves

### MyUpdateBanner
"New version v1.0.2 available — tap to update".

- `latestVersion`*: string, e.g. `1.0.2`
- `onPress`*: tap on the banner
- `backgroundColor`, `fonts`

## Owner page

For the app's owner, not its users: it shows the log kept on this phone, in the live app and the test
build. It needs the database (`db_start`).

1. Add the route, e.g. `app/owner.tsx`:

```tsx
import OwnerPage from 'rs7-shared-native/OwnerPage'
import OwnerTableLogging from 'rs7-shared-native/OwnerTableLogging'

export default function Owner() {
  return <OwnerPage tabs={[{ label: 'Logging', content: <OwnerTableLogging /> }]} />
}
```

2. Open it by pressing and holding the app's name in the top bar:

```tsx
<MyAppBar title={APP_NAME} showBack={showBack} isTestBuild={TEST_BUILD} onTitleLongPress={openOwner} />
```

```ts
function openOwner(): void {
  router.navigate('/owner')
}
```

- **Never show a link or button to it.** The page is hidden, not locked: there is no passcode, and a
  user could find the long press or open the route through the app's link scheme. Add no tab that
  shows or does anything a user must not.
- `OwnerPage` scrolls by itself: don't wrap it, or a tab's content, in `MyScreenScroll`.
- If the app has its own `fonts`, pass them to both components.
- The log's filters start closed: tap **Filters** to open them. The heading shows how many are in use.
- **Truncate Logging** empties `xlg_logging` after a confirmation. The user approved this for that
  table only. In the test build one row is left: the entry for the delete itself.
- Many entries just say `DB_SQL`, the trace of one query, in the test build only. Tap one for its SQL.

## appVersion

- `appVersion(): string`: the installed version from the app's `app.json`, or `''`
- `latestReleaseVersion(latestReleaseUrl: string): Promise<string | null>`: the newest GitHub
  release's version, or null on any failure. Pass
  `https://api.github.com/repos/<owner>/<repo>/releases/latest`. Release tags must be `v` + the
  `app.json` version
- `isNewerVersion(candidate: string, current: string): boolean`: compares two x.y.z versions

The app decides when to check. Skip the check in test builds and app-store builds.

## Database (SQLite)

SQLite is a database engine built into the app, not a server. The whole database is one file in the
app's own storage on the phone. Updating the app keeps it; uninstalling the app or clearing its
storage deletes it. The test app and the real app each have their own. There is no backup.

### Starting it: db_start

Await it once, before the first screen (in the root layout, like the fonts):

```ts
const result = await db_start({
  isTestBuild: TEST_BUILD,
  databaseName: DATABASE_NAME,
  schemaSteps: SCHEMA_STEPS
})
```

It opens the file (creating it the first time), creates this package's own tables (`xlg_logging`,
`xsp_schemasteps`, `xav_appversion`), clears the log if the app version has changed, and runs the
app's new schema steps. It never throws: if `result.ok` is false, show `result.error`. Calling it
again after a failure tries again. Until it has run, every table function returns `ok: false`.

### Schema steps

The app's tables are created and changed by a numbered list in the app, because SQL can't be run by
hand on a phone. Each step runs once on each phone, in order.

```ts
export const SCHEMA_STEPS: SchemaStep[] = [
  { step: 1, description: 'tgm_games', sql: 'CREATE TABLE tgm_games (gm_gmid INTEGER PRIMARY KEY AUTOINCREMENT, gm_name TEXT NOT NULL)' },
  { step: 2, description: 'gm_result', sql: 'ALTER TABLE tgm_games ADD COLUMN gm_result TEXT' }
]
```

- Number them 1, 2, 3… with no gaps, and always pass the full list.
- **Never edit or renumber a released step.** Phones that have run it won't run it again. Correct it
  with a new step.
- **Steps only add** tables, columns and indexes. A step that destroys saved data (`DROP`, `DELETE`)
  needs the user's explicit agreement each time: it would run on every phone, with no backup. This
  package does not check for it.
- A step completes or is undone as a whole. After a failure, later steps wait and it is tried again
  at the next start.
- A step may hold several statements, but not `BEGIN`, `COMMIT` or `ROLLBACK`.
- Table names start with `t`. Names starting with `x` are this package's.

### Table functions

Same names, parameters and results as rs7-shared. Each returns a `TableResult`, `{ ok, data, error }`,
and never throws. `?` marks optional parameters; all take an object except `table_check`.

| Function | Parameters | `data` |
|---|---|---|
| `table_fetch` | `caller, table, whereColumnValuePairs?, orderBy?, distinct?, columns?, limit?` | the rows |
| `table_fetch_join` | as `table_fetch`, and `joins?` | the rows |
| `fetchFiltered` | `caller, table, joins?, filters?, orderBy?, limit?, offset?` | one page of rows |
| `fetchTotalRows` | `caller, table, joins?, filters?` | the number of rows on all pages |
| `table_write` | `caller, table, columnValuePairs, conflictColumn?` | the inserted row; with `conflictColumn`, `[]` if it already existed |
| `table_update` | `caller, table, columnValuePairs, whereColumnValuePairs` (equality only) | the updated rows |
| `table_upsert` | `caller, table, columnValuePairs, conflictColumns, updateColumns?` | the inserted or updated row; `[]` if it already existed and there was nothing to update |
| `table_delete` | `table, whereColumnValuePairs?, returning?, caller?` | the deleted rows if `returning`, else `[]` |
| `table_count` | `table, whereColumnValuePairs?, caller?` | the number of rows |
| `table_check` | `(tableColumnValuePairs, caller?, level?, severity?)` | `{ found, message }` |
| `table_query` | `caller, query, params?, table?, isupdate?` | the rows |

- `conflictColumn` and `conflictColumns` need a UNIQUE index or primary key on those columns.
- `table_write` without `conflictColumn` returns `ok: false` when the row breaks a UNIQUE index or primary key.
- `table_update`, and each check given to `table_check`, need at least one condition: without one they
  return `ok: false`.
- `table_delete` with no conditions deletes every row. An empty `NOT IN` list is refused.
- `fetchFiltered` and `fetchTotalRows` are for paged lists: give both the same `joins` and
  `filters`. Their `LIKE`
  finds the value anywhere in the column; `table_fetch`'s needs its own `%`. Unlike rs7-shared they
  take no `distinctColumns`.
- A condition is `{ column, operator, value }`, both in `whereColumnValuePairs` and in `filters`:
  - `operator`: `=`, `<>`, `>`, `>=`, `<`, `<=`, `LIKE`, `NOT LIKE`, `IN`, `NOT IN`, `IS NULL`, `IS NOT NULL` or
    `ARRAY_OVERLAP`. In `whereColumnValuePairs` it may be left out, which means `=`; in `filters` it is required
  - `value`: always required. `IN`, `NOT IN` and `ARRAY_OVERLAP` take a list. `IS NULL` and `IS NOT NULL` ignore
    it: give `''`
  - `table_update` takes `{ column, value }` only
- `joins` is a list of LEFT JOINs, `{ table, on }`, e.g.
  `[{ table: 'tpl_players', on: 'pl_plid = gm_plid' }]`.
- Use `table_query` only when no other function fits. Placeholders are `$1`, `$2`…, one statement
  per call.

Options, as in rs7-shared:

| Option | Functions | What it does here |
|---|---|---|
| `noLog` | all but `table_check` | leaves out the "DB_SQL" trace entry |
| `severity` | all | severity of the entries for a successful call; default `'I'`, so test build only |
| `level` | all | only recorded in the log; default 1 |
| `isupdate` | `table_query` only | only recorded in the log |
| `skipCache` | all but `table_count` and `table_check` | nothing: there is no cache |

Passing an option to a function that doesn't take it fails the app's type-check.

### Attaching another SQLite file: db_attach, db_detach

For a ready-made SQLite file the app has downloaded. Attach it to the open database and the table
functions can read its tables, logged as usual.

```ts
const result = await db_attach({ path: file.uri, alias: 'snapshot', caller: 'snapshotStore' })
```

- `db_attach({ path, alias, caller })`: `path` is a `file://` URI or a plain path; `alias` has letters,
  digits and `_` only. Returns `ok: false` if `db_start` hasn't run, the alias is already attached, or
  the file is missing, has no tables or isn't a SQLite database
- `db_detach({ alias, caller })`: `ok: true` also when the alias isn't attached
- `db_isAttached(alias): boolean`: doesn't know about an `ATTACH` run through `table_query`

The first two return a `TableResult<null>` and never throw.

- **Table names:** SQLite looks in the app's own database first, then in the attached files in the order
  they were attached. So queries need no change, but if both have a table of the same name, the app's
  own is used. In `table_query`, `snapshot.tpl_players` names the attached one.
- **Attach at every start**, after `db_start`: an attachment ends when the app closes.
- **Detach before replacing the file**, then attach the new one. If `db_detach` returns `ok: false`
  (a query is still reading the file), don't replace it.
- **Don't attach or detach inside a transaction.** SQLite refuses to detach a file that the
  transaction has read ("database is locked").
- **The file is not read only.** Writing to a table that only the attached file has changes that file.
- **A missing file:** SQLite creates an empty one at that path, which stays there after the failure. So
  don't take "the file exists" to mean "it was downloaded".

### Where results differ from Postgres

- True/false comes back as 1/0. Both `true` and `1` work as a value, except in the `filters`
  of `fetchFiltered` and `fetchTotalRows`, which take text, numbers and lists only: use `1` or `0` there.
- There is no date type: save dates as ISO text (`new Date().toISOString()`), which sorts correctly.
- An array is saved as JSON text and comes back as text: read it with `JSON.parse`. `ARRAY_OVERLAP`
  works on such a column, and numbers don't match text (`5` is not `'5'`).
- `LIKE` ignores upper/lower case (A–Z).
- `table_query` takes SQLite's SQL: no `ILIKE`, `::` casts or `ANY()`, and give a computed column an
  `AS` name.

## Downloading a file: file_download

Downloads a file from the web straight to the phone's storage, never into memory.

```ts
const newFile = new File(Paths.document, 'games-new.db')
const result = await file_download({
  url: SNAPSHOT_URL,
  destination: newFile,
  timeoutMs: SNAPSHOT_FETCH_TIMEOUT_MS,
  maxBytes: SNAPSHOT_MAXBYTES,
  errorMessage: 'The games could not be downloaded. Check your internet connection and try again.',
  caller: 'snapshotRemote',
  onProgress: showProgress
})
if (!result.ok) setMessage(result.error ?? '')
```

- `url`*, `caller`*; `destination`*: an `expo-file-system` `File`, replaced if it is there. Its folder
  must exist
- `timeoutMs`*, `maxBytes`*: no defaults. Choose them for the app's file, as constants, with room for it
  to grow
- `errorMessage`*: what `error` says when the download fails: no connection, a wrong address, or
  `timeoutMs` passed
- `onProgress({ bytesWritten, totalBytes })`: called up to about 10 times a second; make your own text
  from it. `totalBytes` is -1 when the server doesn't give the size

It returns a `TableResult<null>` and never throws. The real reason for a failure is in the log.

- **A file over `maxBytes`** is stopped as soon as that is known. `error` is then "The file is too large."
- **After a failure nothing is left behind.** The download goes to `<destination>.part` and is moved into
  place only when complete, so a file already at the destination is kept.
- **Still, don't download over a file in use.** The move deletes the old file first, so if the move itself
  fails the old file may be gone. And a database must be detached before its file is replaced.
- **Check the contents yourself** before using the file: a wrong page can download without an error.

## Logging: write_logging

```ts
write_logging({ lg_caller: 'gameStore', lg_functionname: 'saveGame', lg_msg: 'Game not saved: ' + message, lg_severity: 'E' })
```

Same parameters as rs7-shared, and it never throws. The table functions log their own calls and
failures. Without `lg_severity` the entry is an error, `'E'`. It returns a promise: true if a row was
written, false if the entry was skipped, printed instead, or failed.

- **With the database started:** a row in `xlg_logging`. `'E'`, `'W'` and `'D'` (debugging the real
  app) are always written, `'I'` only in the test build. The log is emptied when the app version
  changes, or with Truncate Logging on the [owner page](#owner-page); otherwise it is never trimmed.
- **Without a database, or before `db_start`:** printed with `console.log`, whatever the severity,
  and not kept. This works without `expo-sqlite` installed.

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

## Imports

| Import | Export |
|---|---|
| `rs7-shared-native/AppBar` | default `AppBar` |
| `rs7-shared-native/BlueBox` | default `BlueBox` |
| `rs7-shared-native/ListBox` | default `ListBox` |
| `rs7-shared-native/ListRow` | default `ListRow`, type `ListRowResult` |
| `rs7-shared-native/ScreenScroll` | default `ScreenScroll` |
| `rs7-shared-native/UpdateBanner` | default `UpdateBanner` |
| `rs7-shared-native/appVersion` | `appVersion`, `latestReleaseVersion`, `isNewerVersion` |
| `rs7-shared-native/constants` | every constant below, type `AppFonts` |
| `rs7-shared-native/db_start` | `db_start` (needs `expo-sqlite`) |
| `rs7-shared-native/table_fetch`, `/table_write`, `/table_update`, `/table_upsert`, `/table_delete`, `/table_count`, `/table_check`, `/table_query` | the function of that name |
| `rs7-shared-native/write_logging` | `write_logging` |
| `rs7-shared-native/structures` | types `TableResult`, `ColumnValuePair`, `WriteColumnValuePair`, `Comparison_operator`, `TableColumnValuePairs`, `SchemaStep`, `WriteLoggingProps`, `table_Logging` |
| `rs7-shared-native/db` | `sql`, for this package's own use: call the table functions instead |

## Constants and overrides

The defaults live in this package. To override one, put a constant in the app's own
`src/constants.ts` and pass it in as the prop. Don't redefine a default the app doesn't change.

```tsx
<AppBar title={APP_NAME} showBack={showBack} isTestBuild={TEST_BUILD} backgroundColor={APP_BAR_COLOR} />
<ListBox borderColor={APP_BAR_COLOR}>{rows}</ListBox>
```

| Constant | Default | Override with |
|---|---|---|
| `App_dftFonts` | Source Sans 3 names (below) | `fonts` on each component with text |
| `AppBar_dftBackgroundColor` | `#1F4D3A` | AppBar `backgroundColor` |
| `AppBar_testDftBackgroundColor` | `#8B1E1E` | AppBar `testBackgroundColor` |
| `AppBar_dftHeight` | 44 | no prop |
| `AppBar_maxTextScale` | 1.4 | no prop |
| `BlueBox_dftBackgroundColor` | `#BFDBFE` | BlueBox `backgroundColor` |
| `BlueBox_dftAccentColor` | `#1d4ed8` | BlueBox `accentColor` |
| `BlueBox_titleLineHeight` | 28 | no prop |
| `BlueBox_buttonHeight` | 22 | no prop |
| `ListBox_dftBorderColor` | `#1F4D3A` | ListBox `borderColor` |
| `ListBox_dftBackgroundColor` | `#E3EDE6` | ListBox `backgroundColor` |
| `ListBox_headingDftColor` | `#166534` | ListBox `headingColor` |
| `ListRow_dftBackgroundColor` | `#FFF4CC` | ListRow `backgroundColor` |
| `ScreenScroll_padding` | 16 | no prop |
| `ScreenScroll_dftGap` | 10 | ScreenScroll `gap` |
| `UpdateBanner_dftBackgroundColor` | `#1d4ed8` | UpdateBanner `backgroundColor` |

### Fonts

The app loads the font; this package only names it. With the defaults, the app's root layout must
load `SourceSans3_400Regular`, `SourceSans3_700Bold` and `SourceSans3_700Bold_Italic` from
`@expo-google-fonts/source-sans-3` with `useFonts` (expo-font). For another font, load it and pass
`fonts={{ regular, bold, boldItalic }}`. Each style is its own family, so never add `fontWeight` or
`fontStyle`.

## Components

Props marked * are required.

### AppBar
The app's top bar, set as the navigator's `header`. The back arrow uses Expo Router.

- `title`*: string, usually the app's name
- `showBack`*: boolean, shows the back arrow
- `isTestBuild`*: boolean; pass the app's `TEST_BUILD`. True gives the test colour
- `backgroundColor`, `testBackgroundColor`, `fonts`

### BlueBox
Light blue box naming what is open. Not tappable itself: wrap it in a `Pressable`.

- `title`*: string, bold, wraps
- `label`: small text before the title; `buttonLabel`: button after it; `detail`: second line
- `backgroundColor`, `accentColor`, `fonts`

### ListBox
Outlined box around a list of rows.

- `children`*: the rows
- `heading`: string, bold title at the top
- `borderColor`, `backgroundColor`, `headingColor`, `fonts`

### ListRow
One tappable row in a ListBox.

- `title`*: string, one line, cut with "…"
- `detail`*: string, the line below
- `onPress`*: tap on the row
- `result`: `ListRowResult`, `{ text, color }`, a badge at the right
- `backgroundColor`, `fonts`

### ScreenScroll
The scrolling page a screen is built on. Keeps the last item clear of the phone's navigation bar.

- `children`*: the content
- `gap`: number, space between items
- `ref`: `Ref<ScrollViewInstance>`, for screens that scroll themselves

### UpdateBanner
"New version v1.0.2 available — tap to update".

- `latestVersion`*: string, e.g. `1.0.2`
- `onPress`*: tap on the banner
- `backgroundColor`, `fonts`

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
| `table_write` | `caller, table, columnValuePairs, conflictColumn?` | the inserted row; `[]` if it already existed |
| `table_update` | `caller, table, columnValuePairs, whereColumnValuePairs` (equality only) | the updated rows |
| `table_upsert` | `caller, table, columnValuePairs, conflictColumns, updateColumns?` | the inserted or updated row |
| `table_delete` | `table, whereColumnValuePairs?, returning?, caller?` | the deleted rows if `returning`, else `[]` |
| `table_count` | `table, whereColumnValuePairs?, caller?` | the number of rows |
| `table_check` | `(tableColumnValuePairs, caller?, level?, severity?)` | `{ found, message }` |
| `table_query` | `caller, query, params?, table?, isupdate?` | the rows |

- `conflictColumn` and `conflictColumns` need a UNIQUE index or primary key on those columns.
- `table_delete` with no conditions deletes every row. An empty `NOT IN` list is refused.
- Use `table_query` only when no other function fits. Placeholders are `$1`, `$2`…, one statement
  per call.

Options, as in rs7-shared:

| Option | What it does here |
|---|---|
| `noLog` | leaves out the "DB_SQL" trace entry (not on `table_check`) |
| `severity` | severity of the entries for a successful call; default `'I'`, so test build only |
| `level` | only recorded in the log |
| `isupdate` | only recorded in the log |
| `skipCache` | nothing: there is no cache |

### Where results differ from Postgres

- True/false comes back as 1/0. Both `true` and `1` work as a value.
- There is no date type: save dates as ISO text (`new Date().toISOString()`), which sorts correctly.
- An array is saved as JSON text and comes back as text: read it with `JSON.parse`. `ARRAY_OVERLAP`
  works on such a column, and numbers don't match text (`5` is not `'5'`).
- `LIKE` ignores upper/lower case (A–Z).
- `table_query` takes SQLite's SQL: no `ILIKE`, `::` casts or `ANY()`, and give a computed column an
  `AS` name.

## Logging: write_logging

```ts
write_logging({ lg_caller: 'gameStore', lg_functionname: 'saveGame', lg_msg: 'Game not saved: ' + message, lg_severity: 'E' })
```

Same parameters as rs7-shared, and it never throws. The table functions log their own calls and
failures.

- **With the database started:** a row in `xlg_logging`. `'E'`, `'W'` and `'D'` (debugging the real
  app) are always written, `'I'` only in the test build. The log is emptied when the app version
  changes; otherwise it is never trimmed.
- **Without a database, or before `db_start`:** printed with `console.log`, whatever the severity,
  and not kept. This works without `expo-sqlite` installed.

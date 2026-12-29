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

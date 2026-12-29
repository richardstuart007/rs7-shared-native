# PLAN_components-and-appversion — rs7-shared-native

## Title
Part 1: the shared components and appVersion

## Plan

Agreed with the user 2026-12-29:

- The package is designed for how it should work; the apps comply.
- The constants live here. Each is a default that an app overrides by passing its own constant in
  through a prop.
- Default exports. Prettier width 100. Version starts at 1.0.0. Relative imports only (`@/` would
  point at the app's own `src`).

### A. Project setup
- [x] A1. `package.json`: name `rs7-shared-native`, version 1.0.0, private, `exports` as in section D,
      no `dependencies`, no build script
- [x] A2. `tsconfig.json` (extends `expo/tsconfig.base`, strict, no `@/` alias), `.npmrc` and
      `.gitignore` (as the native apps have)
- [x] A3. Install `expo`, `expo-router`, `expo-constants`, `react`, `react-native`,
      `react-native-safe-area-context` as peerDependencies and devDependencies, and `typescript`,
      `@types/react` as devDependencies only. Approval through safe-install first. Ranges as the
      native apps use: expo ~58.1.4, expo-router ~58.1.1, expo-constants ~58.0.13, react 19.3.0,
      react-native 0.88.2, react-native-safe-area-context ~5.11.1, typescript ~6.0.3,
      @types/react ~19.3.0

- [x] A4. `.vscode/settings.json`: copied from rs7-shared (user, 2026-12-29)

### B. `src/constants.ts`

| Constant | Value |
|---|---|
| `App_dftFonts` | regular `SourceSans3_400Regular`, bold `SourceSans3_700Bold`, boldItalic `SourceSans3_700Bold_Italic` (the app loads the font) |
| `AppBar_dftBackgroundColor` | `#1F4D3A` |
| `AppBar_testDftBackgroundColor` | `#8B1E1E` |
| `AppBar_dftHeight` | 44 |
| `AppBar_maxTextScale` | 1.4 |
| `BlueBox_dftBackgroundColor` | `#BFDBFE` |
| `BlueBox_dftAccentColor` (outline and button) | `#1d4ed8` |
| `BlueBox_titleLineHeight` | 28 |
| `BlueBox_buttonHeight` | 22 |
| `ListBox_dftBorderColor` | `#1F4D3A` |
| `ListBox_dftBackgroundColor` | `#E3EDE6` |
| `ListBox_headingDftColor` | `#166534` |
| `ListRow_dftBackgroundColor` | `#FFF4CC` |
| `ScreenScroll_padding` | 16 |
| `ScreenScroll_dftGap` | 10 |
| `UpdateBanner_dftBackgroundColor` | `#1d4ed8` |

- [x] B1. Write `src/constants.ts` with these values

### C. Components and appVersion
Existing behaviour and props are kept. New props are optional unless marked required.

- [x] C1. `src/components/AppBar.tsx`: new `isTestBuild` (required), `backgroundColor`,
      `testBackgroundColor`, `fonts`
- [x] C2. `src/components/BlueBox.tsx`: new `backgroundColor`, `accentColor`, `fonts`
- [x] C3. `src/components/ListBox.tsx`: new `borderColor`, `backgroundColor`, `headingColor`, `fonts`
- [x] C4. `src/components/ListRow.tsx`: new `backgroundColor`, `fonts`; still exports `ListRowResult`
- [x] C5. `src/components/ScreenScroll.tsx`: no new props
- [x] C6. `src/components/UpdateBanner.tsx`: new `backgroundColor`, `fonts`; text in the package's
      bold font
- [x] C7. `src/appVersion.ts`: `appVersion()`, `latestReleaseVersion(latestReleaseUrl)`,
      `isNewerVersion(candidate, current)`; the release address is passed in by the app

### D. Exports
- [x] D1. `rs7-shared-native/` + `AppBar`, `BlueBox`, `ListBox`, `ListRow`, `ScreenScroll`,
      `UpdateBanner`, `appVersion`, `constants`

### E. Check
- [x] E1. `npx tsc --noEmit` passes

### F. Guide for the apps
- [x] F1. One `CONSUMING_PROJECTS.md` in this package (agreed 2026-12-29; replaces the brief's note
      per app): install line, imports, props, constants, how to override

## Changes
### package.json, tsconfig.json, .npmrc, .gitignore
- New: a source-only package with 8 exports, version 1.0.0, no build script

### src/constants.ts
- New: every default and size in one place, plus the `AppFonts` type for the `fonts` prop

### src/components/ (AppBar, BlueBox, ListBox, ListRow, ScreenScroll, UpdateBanner)
- New, from the native apps' own copies: same layout and behaviour; colours and fonts are now props
  that default to `src/constants.ts`. AppBar takes `isTestBuild` instead of reading `TEST_BUILD`
- UpdateBanner uses the package's bold font

### src/appVersion.ts
- New, from the native apps' own copies: `latestReleaseVersion` takes the release address

### CONSUMING_PROJECTS.md
- New: the guide an app's own Claude session follows

### .vscode/settings.json
- New: exact copy of rs7-shared's (Prettier on save, red window colour)

### package.json, package-lock.json (dependencies)
- The six Expo / React packages as peer and dev dependencies, `typescript` and `@types/react` as dev
  only, in the agreed ranges; no `dependencies`

## Testing
- [ ] In this project, run `npx tsc --noEmit`: no errors
- [ ] Read `CONSUMING_PROJECTS.md`: it says what an app's own Claude session needs
- [ ] In the first app to install the package: it starts, and the screens using it load
- [ ] Top bar: right colour, title centred, back arrow goes back; dark red in the test build
- [ ] A colour the app passes in replaces the default
- [ ] Text is in Source Sans 3, and the last item on a long screen scrolls clear of the phone's buttons
- [ ] Update banner: shows when a newer release exists, and tapping it opens the update screen

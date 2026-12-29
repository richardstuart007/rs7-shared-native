# PLAN_listrow-optional-onpress — rs7-shared-native

## Title
ListRow optional onPress, and the `My` prefix on six components

Requested by rs7-bridge-tracker-native, which uses ListRow for rows that must not be tapped:
empty-state rows ("No sessions", "No players"), stats lines and a "Points" line. Today `onPress` is
required, so every row is a button.

## Plan
- [x] `src/components/ListRow.tsx`: `onPress` becomes optional (`onPress?: () => void`)
- [x] `src/components/ListRow.tsx`: without `onPress` the Pressable is disabled and has no
  `accessibilityRole`; with it, the role is 'button' and the row behaves exactly as now. Both are
  named consts above the `return`. The row looks the same either way: same colour, no fading
- [x] `src/components/ListRow.tsx` header: the description says a row is tappable when given
  `onPress`; the `onPress` parameter line says the same; add a Change History entry
- [x] `CONSUMING_PROJECTS.md`, ListRow: `onPress` loses its `*` and reads "tap on the row; without it
  the row is not tappable"
- [x] Wording that would become wrong (added by Claude, not in the request):
  `CONSUMING_PROJECTS.md` "One tappable row in a ListBox." becomes "One row in a ListBox, tappable
  when given `onPress`."; the `src/components/ListBox.tsx` header "the rows inside it are" becomes
  "a row inside it is when given `onPress`"
- [x] Run Prettier on the changed source files, then `npx tsc --noEmit`
- [x] Rename the six components without the `My` prefix that marks a shared component (agreed by the
  user, 2026-12-30): `AppBar`, `BlueBox`, `ListBox`, `ListRow`, `ScreenScroll`, `UpdateBanner` become
  `MyAppBar`, `MyBlueBox`, `MyListBox`, `MyListRow`, `MyScreenScroll`, `MyUpdateBanner`. Covers the
  files, the export paths, the type (`MyListRowResult`), the constants (e.g.
  `MyListRow_dftBackgroundColor`) and `CONSUMING_PROJECTS.md`. No aliases for the old names.
  `OwnerPage` and `OwnerTableLogging` keep their names, which match rs7-shared's
- [x] Prettier and `npx tsc --noEmit` again after the rename

Not wanted: a `highlighted` prop. The app passes its highlight colour through `backgroundColor`.

## Changes
### src/components/ (MyAppBar, MyBlueBox, MyListBox, MyListRow, MyScreenScroll, MyUpdateBanner)
- Renamed from the same names without `My`, the prefix that marks a shared component. The function,
  its constants and, for the row, its type (`MyListRowResult`) are renamed with the file; a Change
  History entry in each. No aliases for the old names, so apps must change their imports

### src/components/MyListRow.tsx
- `onPress` is optional. Without it the Pressable is disabled and has no accessibility role, so the
  row can't be tapped; it looks the same. With it, the row behaves as before
- Header: description, `onPress` parameter line and a Change History entry

### src/components/MyListBox.tsx
- Header: a row inside the box is tappable when given `onPress`

### src/constants.ts
- The six components' constants take the new prefix, e.g. `MyListRow_dftBackgroundColor`; values
  unchanged

### src/UI/OwnerPage.tsx, src/UI/OwnerTableLogging.tsx, src/appVersion.ts
- Use the new names

### package.json
- The six export paths take the new names, e.g. `rs7-shared-native/MyListRow`

### CONSUMING_PROJECTS.md
- The new names throughout
- MyListRow: `onPress` is no longer marked required; the summary line says when a row is tappable

## Testing
- [ ] In rs7-chess-native, once it has this version and its imports are changed: `npx tsc --noEmit`
  passes, and the top bar, home screen and players screen look as before
- [ ] In the same app: rows on the home screen still respond to a tap, and tapping a row on the
  owner page's log screen still opens its popup
- [ ] In rs7-bridge-tracker-native, once it has this version: a MyListRow without `onPress` (e.g. "No
  sessions") does nothing when tapped, and has the same colour as a tappable row, not faded

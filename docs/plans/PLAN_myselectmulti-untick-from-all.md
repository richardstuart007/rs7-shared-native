# PLAN_myselectmulti-untick-from-all — rs7-shared-native

## Title
MySelectMulti: optional untickFromAll prop

Why: for a "what to show" list (e.g. which table columns are shown), every item should start ticked
and a tap should remove just that one. Today a tap while everything is selected leaves only that
item. rs7-shared's MySelectMulti is getting the same prop with the same rules: keep the two in sync.

## Plan
- [x] `src/components/MySelectMulti.tsx`: add the optional boolean prop `untickFromAll`, default
      false. Without it nothing changes. When true:
  - everything selected: the "All" row and every option show ticked
  - tapping a ticked option removes only that one
  - an empty selection counts as everything selected: all ticked, and a tap removes just that one
  - the last ticked option can't be unticked (the tap does nothing, `onChange` is not called), so at
    least 1 always stays
  - tapping the "All" row selects everything, as now
  - the box text is unchanged: `selectAllLabel` for all, else "N selected"
- [x] Same file, header: `untickFromAll` under Parameters; NOTES (what it changes, and that the
      "only that row is ticked" note is for when it is off); a CHANGE HISTORY entry
- [x] `CONSUMING_PROJECTS.md`, MySelectMulti section: add `untickFromAll`
- [x] Run Prettier and `npx tsc --noEmit`

Not here, rs7-shared only: the `minSelected` and `maxSelected` rules, and ticked items moving to the
top. This package's MySelectMulti has none of these.

`MySelectBox.tsx` and `isSelectionFiltering.ts` need no change.

## Changes
### src/components/MySelectMulti.tsx
- New optional prop `untickFromAll`, default false: with everything or nothing selected, every option
  and the "All" row show ticked, and a tap removes just that one; the last ticked one stays
- Header updated: Parameters, NOTES, CHANGE HISTORY
### CONSUMING_PROJECTS.md
- `untickFromAll` added to the MySelectMulti section

## Testing
In an app using this version of the package, on a MySelectMulti:
- [ ] Without `untickFromAll`: with "All" ticked, tap an option: only that one is left, as before
- [ ] With `untickFromAll` and everything selected: "All" and every option show ticked
- [ ] Tap one: only that one is unticked, and the box shows "N selected"
- [ ] Tap it again: everything is ticked and the box shows the "All" text
- [ ] Start with an empty selection: all show ticked, and a tap removes just that one
- [ ] Untick down to one option, then tap it: it stays ticked
- [ ] Tap the "All" row: everything is ticked again

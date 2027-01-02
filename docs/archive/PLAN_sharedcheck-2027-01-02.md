# PLAN_sharedcheck-2027-01-02 — rs7-shared-native

## Title
Shared package checks

## Plan
- [x] Check the fixed styles against the rs7-shared work (groups A and B, asked for by the user)
- [x] `CONSUMING_PROJECTS.md` matches the code (group C)
- n/a: style overrides, labels, demo tabs (sharedcheck 1, 2 and 4: web components and the demo page only)

### Agreed 2027-01-02: all of group A (items 1-21)
User: "1) Unlock all the props 2) make the defaults constants with a name <function>_<propname> 3) add the prop".
The exact props and their values are in the group A table below. What is listed there as "Left fixed" stays fixed.

**Every new prop gets its own constant in `src/constants.ts`, named exactly `<Component>_<propName>`.**
- If that constant already exists (item 23), it is used as it is.
- If the value already exists under another name, the new constant is set from it, so the value is written
  once. No existing constant is renamed or removed:

| New constant | Set from |
|---|---|
| `MyAppBar_height` | `MyAppBar_dftHeight` |
| `MyTextarea_fontSize`, `_textColor`, `_backgroundColor`, `_paddingHorizontal` | the `MyInput_…` constant of the same prop |
| `MySelectMulti_height`, `_fontSize`, `_textColor`, `_backgroundColor`, `_labelFontSize`, `_labelColor`, `_popupBackgroundColor` | the `MySelect_…` constant of the same prop |
| `MySelect_popupBackgroundColor`, `MyColumnPicker_popupBackgroundColor`, `MyConfirmDialog_backgroundColor` | `MyPopup_dftBackgroundColor` |
| `MyConfirmDialog_maxWidth` | `MyPopup_maxWidth` (new: `'100%'`, the same as today's full width) |
| `MyConfirmDialog_noButtonColor`, `MyColumnPicker_buttonColor` | `MyButton_dftBackgroundColor` |
| `MyConfirmDialog_buttonSize`, `MyColumnPicker_buttonSize` | `MyButton_dftSize` |
| `MyColumnPicker_activeColor` | `MyToggle_dftActiveColor` |
| `MyColumnPicker_fontSize` | `MyToggle_fontSize` |
| `MyPaginationFooter_activeColor`, `_cellSize` | `MyPagination_activeColor`, `MyPagination_cellSize` |
| `OwnerPage_activeColor` | `MyTab_dftActiveColor` |

MyInputNumeric passes MyInput's new props straight on to MyInput, so only `errorBorderColor` is its own.

- [x] A1. `src/constants.ts`: add the constants, describe them in the top comment, and add the naming rule there (item 22)
- [x] A2. Popups and messages: MyPopup, MyConfirmDialog, MyLoadingMessage, MyHelp (items 1, 2, 3, 9)
- [x] A3. Inputs: MyInput, MyInputNumeric, MyTextarea, MySelect, MySelectMulti, with MySelectBox, and MyToggle (items 5-8, 10)
- [x] A4. Buttons, tabs and lists: MyButton, MyTab, MyListBox, MyListRow, MyColumnPicker, and MyPaginationFooter with
      MyPagination and MySelectRows (items 4, 11, 15-18)
- [x] A5. Page parts: MyScreenScroll, MyAppBar, MyBlueBox, MyUpdateBanner, OwnerPage, OwnerTableLogging (items 12-14, 19-21)
- [x] A6. `CONSUMING_PROJECTS.md`: add every new prop and its constant (item 40)
- [x] A7. Check: Prettier, `npx tsc --noEmit`, and compare every default with today's value. Write the `## Testing`
      checklist, with a value to try for each component's props

- [x] C1. `CONSUMING_PROJECTS.md`: the guide corrections, items 26-39 (user: "#code with the guide corrections included")
- [x] D1. `src/components/MyUpdateBanner.tsx`: add `accessibilityRole='button'` to its Pressable, as MyButton has, so a
      screen reader says it is a button. Nothing changes on screen. Add a change-history line, then run Prettier and
      `npx tsc --noEmit`. Add to `## Testing`: with TalkBack on, the banner is read out as a button and still opens
      on a double tap (agreed 2027-01-02)
- [x] E1. Second `#sharedcheck`, after the changes: `CONSUMING_PROJECTS.md` matches the code — checked and listed
- [x] E2. `CONSUMING_PROJECTS.md`: items 41 and 42 (user: "#code with both guide fixes and the MyUpdateBanner fix")

Rules agreed for any fix: small size or colour changes in the apps are fine, nothing may stop an app
working; no export, prop or import path is removed or renamed; new props are optional and default to
today's value; where guide and code disagree, the guide is corrected.

## Changes

### sharedcheck — findings
As found, before the changes listed further down. In group A, every prop is new and optional. "was" is today's value, which
stays the default.

**A — Fixed styles that could become props**

| Item | Component | Proposed props |
|---|---|---|
| 1 | MyConfirmDialog | `backgroundColor`, `maxWidth` (both passed to MyPopup); `warningColor` (was `#dc2626`), `yesButtonColor` (was `#ef4444`), `noButtonColor`, `buttonSize` (both passed to MyButton), `titleFontSize` (was 18), `fontSize` (was 14), `textColor` (was black), `gap` (was 8), `buttonsGap` (was 24), `buttonsMarginTop` (was 8) |
| 2 | MyPopup | `overlayColor` (was 40% black), `closeButtonColor` (was `#6b7280`), `maxHeight` (was 85%), `maxWidth` (was none: full width), `borderRadius` (was 8), `contentPadding` (was 16) |
| 3 | MyLoadingMessage | `spinnerSize` (was `'large'`; a number works on Android), `fontSize` (was 14), `textColor` (was black), `gap` (was 10), `padding` (was 12) |
| 4 | MyPaginationFooter | `padding` (was 8), `gap` (was 8), `borderRadius` (was 8), `totalRowsFontSize` (was 13), `totalRowsColor` (was `#374151`), `activeColor` (page number and rows-per-page button, both `#2563eb`), `cellSize` (was 32), `cellFontSize` (was 13) |
| 5 | MyInput, and so MyInputNumeric | `height` (minimum; was 36), `fontSize` (was 14), `textColor` (was black), `backgroundColor` (was white), `paddingHorizontal` (was 8) |
| 6 | MyInputNumeric | `errorBorderColor` (was `#ef4444`) |
| 7 | MyTextarea | `fontSize`, `textColor`, `backgroundColor`, `paddingHorizontal` (as MyInput), `rowHeight` (was 20; change it with `fontSize`) |
| 8 | MySelect, MySelectMulti | `height` (minimum; was 36), `fontSize` (box and choices; was 14), `textColor` (was black), `backgroundColor` (box; was white), `labelFontSize` (was 14), `labelColor` (was black), `popupBackgroundColor` (passed to MyPopup); MySelectMulti only: `allRowBorderColor` (was `#d1d5db`) |
| 9 | MyHelp | `color` (button and title; was `#2563eb`), `size` (button; was 24), `buttonFontSize` (was 13), `titleFontSize` (was 16), `fontSize` (was 14), `textColor` (was black), `gap` (was 10) |
| 10 | MyToggle | `inactiveColor` (was `#d1d5db`), `thumbColor` (was white), `fontSize` (was 14), `textColor` (was black), `gap` (was 12) |
| 11 | MyTab | `inactiveTextColor` (was `#4b5563`), `minHeight` (was 36), `fontSize` (was 14), `paddingHorizontal` (was 10), `pillActiveTextColor` (was white), `pillBackgroundColor` (was white), `pillBorderColor` (was `#d1d5db`) |
| 12 | MyScreenScroll | `padding` (was 16) |
| 13 | MyAppBar | `height` (was 44), `titleFontSize` (was 18), `textColor` (title and arrow; was white) |
| 14 | MyBlueBox | `textColor` (was black), `titleFontSize` (was 20), `titleLineHeight` (was 28; change the two together), `fontSize` (label and detail; was 14), `buttonTextColor` (was white), `paddingVertical` (was 10), `paddingHorizontal` (was 14) |
| 15 | MyButton | `textColor` (was white), `borderRadius` (was 6) |
| 16 | MyColumnPicker | `buttonColor`, `buttonSize` (passed to MyButton), `popupBackgroundColor` (passed to MyPopup), `activeColor`, `fontSize` (passed to MyToggle) |
| 17 | MyListBox | `headingFontSize` (was 16), `gap` (was 10), `padding` (was 12; also the heading's tap area), `borderRadius` (was 8), `borderWidth` (was 2) |
| 18 | MyListRow | `titleFontSize` (was 14), `detailFontSize` (was 14), `textColor` (was black), `resultFontSize` (was 13), `resultBackgroundColor` (was white), `paddingVertical` (was 12), `paddingHorizontal` (was 14) |
| 19 | MyUpdateBanner | `textColor` (was white), `fontSize` (was 15), `paddingVertical` (was 12), `paddingHorizontal` (was 14) |
| 20 | OwnerPage | `activeColor` (passed to MyTab), `tabBarBorderColor` (was `#e5e7eb`) |
| 21 | OwnerTableLogging | `popupBackgroundColor` (was `#fce7f3`), `selectedRowColor` (was `#dbeafe`), `truncateButtonColor` (was `#ef4444`) |

Implementation notes:
- MyPagination and MySelectRows are internal: the footer passes `activeColor`, `cellSize` and
  `cellFontSize` on to them. MySelectBox likewise takes item 8's props.
- MySelect's search box uses the same `fontSize` as the choices.
- MyHelp: with `size` over 44 the extra tap area becomes 0, never negative.
- MyListBox: the heading's tap area follows `padding`.

Left fixed, on purpose:
- Tap sizes: MyPopup's close button (44), the choices in MySelect and MyColumnPicker (44; they already
  grow with larger text), MyHelp's tap area (44).
- MyAppBar's text growth limit (1.4): without it, large phone text would not fit the bar.
- MyBlueBox's small button: its height and text only fit each other.
- Line widths and small corners of inputs, dropdowns and tabs; tick boxes; fading when disabled: these
  match each other across components.
- MyToggle's switch size: React Native's switch has no size setting.
- OwnerPage's and OwnerTableLogging's layout: only the owner sees them.
- The overlay and maximum height of popups opened by MyConfirmDialog, MySelect, MyHelp and MyColumnPicker.

**B — Naming the constants**

22. `src/constants.ts:3-5` — the top comment describes only the older "dft" naming — add the new rule:
    `<Component>_<propName>` for a prop's default, `<Component>_<what it is>` for anything else.
23. Existing constants whose names already match the new prop, to reuse unchanged: `MyConfirmDialog_warningColor`,
    `MyConfirmDialog_yesButtonColor`, `MyPopup_overlayColor`, `MyInput_height`, `MyInputNumeric_errorBorderColor`,
    `MyTextarea_rowHeight`, `MySelect_height`, `MyHelp_color`, `MyHelp_size`, `MyTab_inactiveTextColor`,
    `MyTab_minHeight`, `MyScreenScroll_padding`, `MyBlueBox_titleLineHeight`, `OwnerTableLogging_popupBackgroundColor`,
    `OwnerTableLogging_selectedRowColor`, `OwnerTableLogging_truncateButtonColor`.
24. `MyAppBar_dftHeight` holds the default of item 13's `height`, but the name doesn't match — agreed: new `MyAppBar_height`, set from it.
25. Defaults that belong to another component — agreed: each prop gets its own constant, set from the other
    component's (see the table under Plan). First proposed as reusing the other constant directly:
    - MyTextarea's `fontSize`, `textColor`, `backgroundColor`, `paddingHorizontal` use `MyInput_…`
    - MySelectMulti uses `MySelect_…`
    - the footer's `activeColor`, `cellSize`, `cellFontSize` use `MyPagination_…` and `MyTab_dftActiveColor`
    - every prop marked "passed to" uses the constant of the component it is passed to

**C — `CONSUMING_PROJECTS.md` matches the code**

Wrong:
26. Line 178 — says MyInput, MyInputNumeric and MyTextarea take every `TextInput` prop except `style` —
    MyInputNumeric ignores `keyboardType`; MyTextarea refuses `multiline` and `numberOfLines`.
27. Lines 61, 111 — "every constant below", but 24 constants are not named anywhere — an app can't tell they exist.
28. Line 98 — `borderColor` is listed for MyInput and MyTextarea only — MyInputNumeric takes it too.
29. Lines 455-463 — the options table doesn't say which functions take which option — `skipCache` on
    `table_count` or `table_check`, or `isupdate` on anything but `table_query`, fails the app's type-check.
30. Line 496 — "both `true` and `1` work as a value" — not in `filters` of `fetchFiltered` and
    `fetchTotalRows`, which take only text, numbers and lists.
31. Line 438 — `table_upsert` gives the row — it gives `[]` when the row exists and there is nothing to update.
32. Line 364 — Truncate Logging "empties" the log — in the test build one row is left: the delete itself is logged.

Missing:
33. Lines 40-68 — doesn't say that only the entries marked "default" are imported without `{ }` — a wrong
    import fails the app's type-check.
34. Lines 307-312 — MyPaginationFooter: doesn't say how to get `totalPages` from `fetchTotalRows` (rows divided
    by rows per page, rounded up), or to go back to page 1 when the rows per page change — an empty page can show.
35. Lines 275-281 — MyHelp: on Android the tap area stops at the edge of the view it is in, so its row needs
    some height — the "?" can be hard to hit.
36. Lines 437, 441 — `table_update`, and each check of `table_check`, need at least one condition — without
    one the call fails.
37. Lines 540-547 — write_logging: doesn't say that `lg_severity` is `'E'` unless given, or that it returns
    true only when a row was written.
38. Line 185 — MySelect: doesn't say that a `value` not in `options` shows an empty box.
39. Lines 62-68 — nine exported types are not listed: `db_start_Props`, `db_attach_Props`, `db_detach_Props`,
    `file_download_Props`, `table_fetch_Props`, `table_fetch_join_Props`, `table_query_Props`,
    `fetchFiltered_Props`, `fetchTotalRows_Props`.
40. Every prop chosen from group A must be added.

Not in package.json's `exports` — no change proposed:
- Recorded as deliberate: `db` (removed on purpose, PLAN_remove-db-export), `schema_run`, `MySelectBox`,
  `MyPagination`, `MySelectRows`.
- No decision recorded, but only used inside the package: `buildSql_Placeholders`, `buildSql_Readable`,
  `buildSqlQuery`, `buildWhereClause`, `normalizeSql`, `OwnerTableLogging_actions`.

No faults found: links to sections, "above"/"below", parameter order, import paths, default colours and
sizes, things documented that no longer exist.

Checked by reading the code and the guide, a script comparing every exported name with the guide, and
`npx tsc --noEmit`, which passes. Nothing was run on a phone.

### Changes made 2027-01-02

#### src/constants.ts
- 99 new constants, each named `<Component>_<propName>`. All 52 existing ones keep their names and values.
- MyPopup's and MyToggle's constants moved up: constants set from them must come after them.
- Top comment: the naming rule (item 22).

#### src/components/MyPopup.tsx, MyConfirmDialog.tsx, MyLoadingMessage.tsx, MyHelp.tsx
- The optional props of items 1, 2, 3 and 9.

#### src/components/MyInput.tsx, MyInputNumeric.tsx, MyTextarea.tsx, MySelect.tsx, MySelectMulti.tsx, MyToggle.tsx
- The optional props of items 5-8 and 10. The tick in a dropdown has the same colour as its text.

#### src/components/MyButton.tsx, MyTab.tsx, MyListBox.tsx, MyListRow.tsx, MyColumnPicker.tsx, MyPaginationFooter.tsx
- The optional props of items 4, 11 and 15-18. MyColumnPicker's `buttonColor` and `buttonSize` apply to both its buttons.

#### src/components/MyScreenScroll.tsx, MyAppBar.tsx, MyBlueBox.tsx, MyUpdateBanner.tsx, src/UI/OwnerPage.tsx, OwnerTableLogging.tsx
- The optional props of items 12-14 and 19-21.

#### src/components/MySelectBox.tsx, MyPagination.tsx, MySelectRows.tsx (internal)
- They take their look from the component that uses them.

#### CONSUMING_PROJECTS.md
- New "Look props" table: every new prop with its default, and which constants have no prop.
- Items 26-39 corrected or added.

#### Checks run
- `npx tsc --noEmit` and Prettier pass.
- A temporary script, not kept, ran the old and new components side by side: all 38 cases give the same
  output without the new props, apart from `maxWidth: '100%'` on popups, which already had that width.
  Each of the 118 new settings changes the output when passed.
- A second one compared the guide's props and defaults with the constants: they match.
- Nothing has been run on a phone.

#### Second round, 2027-01-02
- src/components/MyUpdateBanner.tsx: `accessibilityRole='button'`, so screen readers say it is a button.
- CONSUMING_PROJECTS.md: items 41 and 42, `table_write` with an existing row, and how to write a condition.
- Checks: type-check and Prettier pass; the examples of a condition were type-checked; the component comparison
  was run again, and the banner's new role is the only difference.

### sharedcheck — findings, second run 2027-01-02
Report only; nothing changed. Step D1 was still to do at the time.
41. `CONSUMING_PROJECTS.md:495` — `table_write` is said to give `[]` when the row already exists — only with
    `conflictColumn`; without it the call fails (`ok: false`) — an app could treat a duplicate as harmless and show an error.
42. `CONSUMING_PROJECTS.md:503-512` — how to write a condition is not described: the operators are not listed;
    `operator` may be left out (`=`) in `whereColumnValuePairs` but not in `filters`; `value` is required even for
    `IS NULL` and `IS NOT NULL`, which ignore it — an app following the guide fails its type-check until it guesses.

No other faults: every export, prop, default, link and required mark was compared with the code, and the table
functions' parameters with rs7-shared's.

## Declined

## Testing
The apps install this package from GitHub, so they can only test it once it has been committed here and
reinstalled there.

In each app, after `#reinstall`, with no other change:
- [ ] It type-checks.
- [ ] Its main screens look the same as before: top bar, buttons, lists, inputs, dropdowns, popups.
- [ ] A Yes / No box, a dropdown and a "?" help popup open, work and close as before.
- [ ] The owner page opens, its tabs and page numbers work, and a log entry opens in its pink popup.

With TalkBack (Android's screen reader) on, in an app showing the update banner:
- [ ] The banner is read out as a button, and a double tap still opens it.

In one app, pass these temporarily, look, then remove them:
- [ ] MyConfirmDialog `yesButtonColor='#15803d' maxWidth={300}`: "Yes" is green and the box is narrower.
- [ ] MyPopup `overlayColor='rgba(0, 0, 0, 0.8)' contentPadding={32}`: darker behind, more space inside.
- [ ] MyInput `height={56} fontSize={20}`: a taller box with larger text, which is not cut off.
- [ ] MyInputNumeric `max={5} errorBorderColor='#ea580c'`, then type 9: the outline is orange.
- [ ] MyTextarea `fontSize={20} rowHeight={28}`: three lines fit without scrolling.
- [ ] MySelect `fontSize={20} popupBackgroundColor='#fef9c3'`: larger text in the box and the choices, yellow popup.
- [ ] MySelectMulti `allRowBorderColor='#dc2626'`: a red line under "All".
- [ ] MyHelp `size={44} buttonFontSize={20}`: a larger round button that still opens the popup.
- [ ] MyToggle `inactiveColor='#dc2626'`, switched off: a red track.
- [ ] MyTab `variant='pill' pillBackgroundColor='#fef9c3'`, not selected: yellow.
- [ ] MyButton `textColor='#000000' borderRadius={20}`: black text, round ends.
- [ ] MyColumnPicker `buttonColor='#15803d' fontSize={20}`: both its buttons are green, and the names larger.
- [ ] MyListBox `padding={24}` with `collapsible`: more space inside, and tapping just beside the heading still closes it.
- [ ] MyListRow `titleFontSize={20} resultBackgroundColor='#fef9c3'`: a larger name, a yellow badge.
- [ ] MyPaginationFooter `activeColor='#15803d'`: the current page and the current rows per page are both green.
- [ ] MyLoadingMessage `spinnerSize='small'`: a smaller circle.
- [ ] MyAppBar `height={60} titleFontSize={24}`: a taller bar, the title still centred, and the back arrow works.
- [ ] MyBlueBox `titleFontSize={28} titleLineHeight={36}`: a larger name, not cut off.
- [ ] MyUpdateBanner `fontSize={20}`, MyScreenScroll `padding={32}`: larger text; more space around the screen.
- [ ] OwnerPage `tabBarBorderColor='#dc2626'`, OwnerTableLogging `truncateButtonColor='#ea580c'`: a red line, an orange button.

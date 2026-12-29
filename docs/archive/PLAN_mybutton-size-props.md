# PLAN_mybutton-size-props — rs7-shared-native

## Title
MyButton size and disabled colour props

Requested by rs7-chess-native, to replace the drawing in its own AppButton. Agreed 2026-12-30:

- The package makes no choice by screen size. The app decides and passes sizes in as props.
- The corner radius stays 6.
- Both props are optional; without them MyButton looks exactly as it does now, so the bridge apps
  don't change.

## Plan
- [x] `src/constants.ts`: add the type `MyButtonSize` = `{ paddingVertical: number, paddingHorizontal: number, fontSize: number, minHeight?: number }`
- [x] `src/constants.ts`: add `MyButton_dftSize: MyButtonSize` = `{ paddingVertical: 0, paddingHorizontal: 14, fontSize: 14, minHeight: MyButton_minHeight }`. `MyButton_minHeight` stays exported, still 36. Update the file's header
- [x] `src/components/MyButton.tsx`: add `size?: MyButtonSize`, default `MyButton_dftSize`. It replaces the fixed minHeight, paddingHorizontal and fontSize in the styles. A size passed without `minHeight` has no minimum height
- [x] `src/components/MyButton.tsx`: add `disabledBackgroundColor?: string`, default undefined. When given, a disabled button has that colour at full opacity; when not given, it fades to 0.5 as now
- [x] `src/components/MyButton.tsx`: update the header (Parameters and Change History)
- [x] `CONSUMING_PROJECTS.md`: add both props, `MyButton_dftSize` (override with MyButton `size`) and the `MyButtonSize` type exported from constants
- [x] Run Prettier and `npx tsc --noEmit`
- [x] Write the note for rs7-chess-native (in chat): keep AppButton as a thin wrapper that chooses the size with its own `useIsTablet` and passes `size`, `backgroundColor` (SET_BUTTON_COLOR) and `disabledBackgroundColor` (`#6b7280`) to MyButton

## Changes
### src/constants.ts
- New type `MyButtonSize` and default `MyButton_dftSize` (0 / 14 / 14, minHeight from
  `MyButton_minHeight`): today's look, now overridable

### src/components/MyButton.tsx
- New optional `size` prop, replacing the fixed padding, font size and minimum height, so an app can
  pass its own sizes
- New optional `disabledBackgroundColor` prop: a disabled button is that solid colour. Without it,
  it fades as before
- Header updated

### CONSUMING_PROJECTS.md
- Both props, `MyButton_dftSize` and the `MyButtonSize` type documented

## Testing
- [ ] In a bridge app, after it reinstalls the package: buttons look the same as before, and a disabled one is still faded
- [ ] In rs7-chess-native, once AppButton uses MyButton: buttons are the same height and text size as now on a phone and on a tablet, with slightly squarer corners (6, was 8)
- [ ] In rs7-chess-native: the chosen value in a row of choices is solid grey, not faded, and ignores taps

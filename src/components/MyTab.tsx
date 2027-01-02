//==============================================================================================
//  1) DESCRIPTION
//    MyTab — one tab or choice of a set. The caller holds which one is active.
//
//    Parameters:
//      children    — the tab's text
//      active      — whether this is the selected one; defaults to false
//      variant     — 'underline' (default) for page tabs, 'pill' for a small choice
//      onPress     — tap on the tab
//      disabled    — fades it and ignores taps; defaults to false
//      activeColor — the selected tab's colour; defaults to MyTab_dftActiveColor
//      inactiveTextColor — the text of a tab that isn't selected
//      minHeight   — its height, unless large text needs more
//      fontSize, paddingHorizontal — its text, and the space at each side
//      pillActiveTextColor — 'pill' only: the selected one's text
//      pillBackgroundColor, pillBorderColor — 'pill' only: one that isn't selected
//                    These seven default to the MyTab_ constant of the same name
//      fonts       — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyTab
//    2026-12-31 — optional disabled
//    2027-01-02 — optional props for its height, text, spacing and the other colours
//==============================================================================================

import { Pressable, StyleSheet, Text } from 'react-native'

import {
  App_dftFonts,
  MyTab_dftActiveColor,
  MyTab_fontSize,
  MyTab_inactiveTextColor,
  MyTab_minHeight,
  MyTab_paddingHorizontal,
  MyTab_pillActiveTextColor,
  MyTab_pillBackgroundColor,
  MyTab_pillBorderColor,
  type AppFonts
} from '../constants'

type Props = {
  children: string
  active?: boolean
  variant?: 'underline' | 'pill'
  onPress: () => void
  disabled?: boolean
  activeColor?: string
  inactiveTextColor?: string
  minHeight?: number
  fontSize?: number
  paddingHorizontal?: number
  pillActiveTextColor?: string
  pillBackgroundColor?: string
  pillBorderColor?: string
  fonts?: AppFonts
}

export function MyTab(props: Props) {
  const {
    children,
    active = false,
    variant = 'underline',
    onPress,
    disabled = false,
    activeColor = MyTab_dftActiveColor,
    inactiveTextColor = MyTab_inactiveTextColor,
    minHeight = MyTab_minHeight,
    fontSize = MyTab_fontSize,
    paddingHorizontal = MyTab_paddingHorizontal,
    pillActiveTextColor = MyTab_pillActiveTextColor,
    pillBackgroundColor = MyTab_pillBackgroundColor,
    pillBorderColor = MyTab_pillBorderColor,
    fonts = App_dftFonts
  } = props

  const isPill = variant === 'pill'
  const activeStyle = isPill
    ? { backgroundColor: activeColor, borderColor: activeColor }
    : { borderBottomColor: activeColor }
  const activeTextColor = isPill ? pillActiveTextColor : activeColor
  const textColor = active ? activeTextColor : inactiveTextColor
  const pillStyle = [
    styles.pill,
    { borderColor: pillBorderColor, backgroundColor: pillBackgroundColor }
  ]

  const tabStyle = [
    styles.tab,
    { minHeight, paddingHorizontal },
    isPill ? pillStyle : styles.underline,
    active && activeStyle,
    disabled && styles.disabled
  ]
  const textStyle = { fontFamily: fonts.bold, fontSize, color: textColor }
  const accessibilityState = { selected: active }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole='tab'
      accessibilityState={accessibilityState}
      style={tabStyle}
    >
      <Text style={textStyle}>{children}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  tab: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  underline: { borderBottomWidth: 2, borderBottomColor: 'transparent' },
  pill: {
    borderWidth: 1,
    borderRadius: 6
  },
  disabled: { opacity: 0.5 }
})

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
//      fonts       — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyTab
//    2026-12-31 — optional disabled
//==============================================================================================

import { Pressable, StyleSheet, Text } from 'react-native'

import {
  App_dftFonts,
  MyTab_dftActiveColor,
  MyTab_inactiveTextColor,
  MyTab_minHeight,
  type AppFonts
} from '../constants'

type Props = {
  children: string
  active?: boolean
  variant?: 'underline' | 'pill'
  onPress: () => void
  disabled?: boolean
  activeColor?: string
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
    fonts = App_dftFonts
  } = props

  const isPill = variant === 'pill'
  const activeStyle = isPill
    ? { backgroundColor: activeColor, borderColor: activeColor }
    : { borderBottomColor: activeColor }
  const activeTextColor = isPill ? '#ffffff' : activeColor
  const textColor = active ? activeTextColor : MyTab_inactiveTextColor

  const tabStyle = [
    styles.tab,
    isPill ? styles.pill : styles.underline,
    active && activeStyle,
    disabled && styles.disabled
  ]
  const textStyle = [styles.text, { fontFamily: fonts.bold, color: textColor }]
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
    minHeight: MyTab_minHeight,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10
  },
  underline: { borderBottomWidth: 2, borderBottomColor: 'transparent' },
  pill: {
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff'
  },
  disabled: { opacity: 0.5 },
  text: { fontSize: 14 }
})

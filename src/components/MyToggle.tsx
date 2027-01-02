//==============================================================================================
//  1) DESCRIPTION
//    MyToggle — an on/off switch, with its text at the left
//
//    Parameters:
//      value       — whether it is on
//      onChange    — called with the new value
//      label       — optional text; tapping it works too
//      disabled    — fades it and ignores taps; defaults to false
//      activeColor — its colour when on; defaults to MyToggle_dftActiveColor
//      inactiveColor, thumbColor — its colour when off, and the round part's
//      fontSize, textColor, gap — the text, and the space between it and the switch
//                    These five default to the MyToggle_ constant of the same name
//      fonts       — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    The whole row takes the tap, so React Native's Switch inside it only shows the value.
//
//  3) CHANGE HISTORY
//    2026-12-31 — new, from rs7-shared's MyToggle, without its form fields; the label is new
//    2027-01-02 — optional inactiveColor, thumbColor, fontSize, textColor and gap
//==============================================================================================

import { Pressable, StyleSheet, Switch, Text, View } from 'react-native'

import {
  App_dftFonts,
  MyToggle_dftActiveColor,
  MyToggle_fontSize,
  MyToggle_gap,
  MyToggle_inactiveColor,
  MyToggle_textColor,
  MyToggle_thumbColor,
  type AppFonts
} from '../constants'

type Props = {
  value: boolean
  onChange: (value: boolean) => void
  label?: string
  disabled?: boolean
  activeColor?: string
  inactiveColor?: string
  thumbColor?: string
  fontSize?: number
  textColor?: string
  gap?: number
  fonts?: AppFonts
}

export function MyToggle(props: Props) {
  const {
    value,
    onChange,
    label,
    disabled = false,
    activeColor = MyToggle_dftActiveColor,
    inactiveColor = MyToggle_inactiveColor,
    thumbColor = MyToggle_thumbColor,
    fontSize = MyToggle_fontSize,
    textColor = MyToggle_textColor,
    gap = MyToggle_gap,
    fonts = App_dftFonts
  } = props

  const showLabel = label !== undefined
  const accessibilityState = { checked: value }
  const trackColor = { true: activeColor, false: inactiveColor }
  const rowStyle = [styles.row, { gap }, disabled && styles.disabled]
  const labelStyle = [styles.label, { fontFamily: fonts.regular, fontSize, color: textColor }]

  return (
    <Pressable
      onPress={() => onChange(!value)}
      disabled={disabled}
      accessibilityRole='switch'
      accessibilityLabel={label}
      accessibilityState={accessibilityState}
      style={rowStyle}
    >
      {showLabel && <Text style={labelStyle}>{label}</Text>}
      <View
        pointerEvents='none'
        importantForAccessibility='no-hide-descendants'
        accessibilityElementsHidden
      >
        <Switch value={value} trackColor={trackColor} thumbColor={thumbColor} />
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  disabled: { opacity: 0.5 },
  label: { flex: 1 }
})

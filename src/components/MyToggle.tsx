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
//      fonts       — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    The whole row takes the tap, so React Native's Switch inside it only shows the value.
//
//  3) CHANGE HISTORY
//    2026-12-31 — new, from rs7-shared's MyToggle, without its form fields; the label is new
//==============================================================================================

import { Pressable, StyleSheet, Switch, Text, View } from 'react-native'

import { App_dftFonts, MyToggle_dftActiveColor, type AppFonts } from '../constants'

type Props = {
  value: boolean
  onChange: (value: boolean) => void
  label?: string
  disabled?: boolean
  activeColor?: string
  fonts?: AppFonts
}

export function MyToggle(props: Props) {
  const {
    value,
    onChange,
    label,
    disabled = false,
    activeColor = MyToggle_dftActiveColor,
    fonts = App_dftFonts
  } = props

  const showLabel = label !== undefined
  const accessibilityState = { checked: value }
  const trackColor = { true: activeColor, false: '#d1d5db' }
  const rowStyle = [styles.row, disabled && styles.disabled]
  const labelStyle = [styles.label, { fontFamily: fonts.regular }]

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
        <Switch value={value} trackColor={trackColor} thumbColor='#ffffff' />
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  disabled: { opacity: 0.5 },
  label: { flex: 1, fontSize: 14, color: '#000000' }
})

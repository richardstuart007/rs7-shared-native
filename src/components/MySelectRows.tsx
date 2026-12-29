//==============================================================================================
//  1) DESCRIPTION
//    MySelectRows — the rows-per-page choices, as a row of small buttons
//
//    Parameters:
//      value    — the current rows per page
//      onChange — called with the number chosen
//      options  — the choices
//      fonts    — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MySelectRows; buttons, as React Native has no dropdown
//==============================================================================================

import { StyleSheet, View } from 'react-native'

import { App_dftFonts, type AppFonts } from '../constants'
import { MyTab } from './MyTab'

type Props = {
  value: number
  onChange: (value: number) => void
  options: readonly number[]
  fonts?: AppFonts
}

export default function MySelectRows(props: Props) {
  const { value, onChange, options, fonts = App_dftFonts } = props
  const choices = options.map(option => ({
    option,
    label: String(option),
    isActive: option === value
  }))

  return (
    <View style={styles.row}>
      {choices.map(({ option, label, isActive }) => (
        <MyTab
          key={option}
          variant='pill'
          active={isActive}
          onPress={() => onChange(option)}
          fonts={fonts}
        >
          {label}
        </MyTab>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6 }
})

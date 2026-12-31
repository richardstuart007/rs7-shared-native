//==============================================================================================
//  1) DESCRIPTION
//    MySelectBox — what MySelect and MySelectMulti share: the label, the box showing the current
//    choice, and the popup with an optional search box and the choices. Not exported to the apps.
//
//    Parameters:
//      label         — optional text above the box
//      displayText   — the text in the box
//      options       — the choices, each { value, label }
//      selected      — the values shown with a tick
//      onChoose      — called with the value of the choice tapped
//      isMulti       — true draws tick boxes and stays open after a tap; false draws a tick beside
//                      the current choice and closes
//      topRow        — optional row above the others, always shown, also while searching
//      disabled      — fades the box and ignores taps; defaults to false
//      searchEnabled — shows a search box above the choices; defaults to false
//      borderColor   — the outline; defaults to MySelect_dftBorderColor
//      fonts         — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    Searching only shortens the list: unlike rs7-shared it never changes the choice.
//    The search text is cleared when the popup closes.
//
//  3) CHANGE HISTORY
//    2026-12-31 — new
//==============================================================================================

import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

import {
  App_dftFonts,
  MySelect_dftBorderColor,
  MySelect_height,
  MySelect_rowMinHeight,
  type AppFonts
} from '../constants'
import { MyInput } from './MyInput'
import MyPopup from './MyPopup'

export type MySelectOption = string | { value: string; label: string }

type NormalizedOption = { value: string; label: string }

type TopRow = {
  label: string
  isSelected: boolean
  onPress: () => void
}

type Props = {
  label?: string
  displayText: string
  options: NormalizedOption[]
  selected: string[]
  onChoose: (value: string) => void
  isMulti: boolean
  topRow?: TopRow
  disabled?: boolean
  searchEnabled?: boolean
  borderColor?: string
  fonts?: AppFonts
}

export default function MySelectBox(props: Props) {
  const {
    label,
    displayText,
    options,
    selected,
    onChoose,
    isMulti,
    topRow,
    disabled = false,
    searchEnabled = false,
    borderColor = MySelect_dftBorderColor,
    fonts = App_dftFonts
  } = props
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const showLabel = label !== undefined
  const boxAccessibilityLabel = [label, displayText].filter(Boolean).join(', ')
  const accessibilityState = { expanded: isOpen }

  const searchText = searchTerm.toLowerCase()
  const rows = options
    .filter(option => option.label.toLowerCase().includes(searchText))
    .map(option => ({ ...option, isSelected: selected.includes(option.value) }))
  const showNoRows = rows.length === 0

  const labelStyle = [styles.label, { fontFamily: fonts.bold }]
  const boxStyle = [styles.box, { borderColor }, disabled && styles.disabled]
  const textStyle = [styles.text, { fontFamily: fonts.regular }]
  const noRowsStyle = [styles.noRows, { fontFamily: fonts.regular }]

  return (
    <View style={styles.container}>
      {showLabel && <Text style={labelStyle}>{label}</Text>}
      <Pressable
        onPress={() => setIsOpen(true)}
        disabled={disabled}
        accessibilityRole='combobox'
        accessibilityLabel={boxAccessibilityLabel}
        accessibilityState={accessibilityState}
        style={boxStyle}
      >
        <Text style={textStyle} numberOfLines={1}>
          {displayText}
        </Text>
        <Text style={styles.arrow} allowFontScaling={false}>
          ▾
        </Text>
      </Pressable>

      <MyPopup
        isOpen={isOpen}
        onClose={handleClose}
        closeOnBackdropClick
        keyboardShouldPersistTaps='handled'
      >
        {searchEnabled && (
          <MyInput
            value={searchTerm}
            onChangeText={setSearchTerm}
            placeholder='Search...'
            autoCapitalize='none'
            autoCorrect={false}
            accessibilityLabel='Search'
            fonts={fonts}
          />
        )}
        {topRow && (
          <View style={styles.topRow}>
            <SelectRow
              label={topRow.label}
              isSelected={topRow.isSelected}
              isMulti={isMulti}
              onPress={topRow.onPress}
              fonts={fonts}
            />
          </View>
        )}
        {rows.map(row => (
          <SelectRow
            key={row.value}
            label={row.label}
            isSelected={row.isSelected}
            isMulti={isMulti}
            onPress={() => handleChoose(row.value)}
            fonts={fonts}
          />
        ))}
        {showNoRows && <Text style={noRowsStyle}>No options found</Text>}
      </MyPopup>
    </View>
  )

  //----------------------------------------------------------------------------------------------
  //  handleClose — closes the popup and clears the search
  //----------------------------------------------------------------------------------------------
  function handleClose(): void {
    setIsOpen(false)
    setSearchTerm('')
  }

  //----------------------------------------------------------------------------------------------
  //  handleChoose — passes on the choice, and closes the popup unless several can be chosen
  //  Params:  value — the value of the choice tapped
  //----------------------------------------------------------------------------------------------
  function handleChoose(value: string): void {
    onChoose(value)
    if (!isMulti) handleClose()
  }
}

//----------------------------------------------------------------------------------
//  SelectRow — one choice in the popup
//
//  Params:
//    label      — its text; a blank one is read out as "None"
//    isSelected — whether it is ticked
//    isMulti    — true draws the tick in a tick box
//    onPress    — tap on the row
//    fonts      — the font names
//----------------------------------------------------------------------------------
function SelectRow(props: {
  label: string
  isSelected: boolean
  isMulti: boolean
  onPress: () => void
  fonts: AppFonts
}) {
  const { label, isSelected, isMulti, onPress, fonts } = props

  const tick = isSelected ? '✓' : ''
  const accessibilityRole = isMulti ? 'checkbox' : 'radio'
  const accessibilityLabel = label === '' ? 'None' : label
  const accessibilityState = { checked: isSelected }
  const tickStyle = [styles.tick, isMulti && styles.tickBox]
  const textStyle = [styles.text, { fontFamily: fonts.regular }]

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={accessibilityState}
      style={styles.row}
    >
      <View style={tickStyle}>
        <Text style={styles.tickText} allowFontScaling={false}>
          {tick}
        </Text>
      </View>
      <Text style={textStyle}>{label}</Text>
    </Pressable>
  )
}

//----------------------------------------------------------------------------------
//  normalizeOption — turns a plain string into { value, label }, both that string
//  Params:  option — a string, or { value, label }, which is returned unchanged
//  Returns: { value, label }
//----------------------------------------------------------------------------------
export function normalizeOption(option: MySelectOption): NormalizedOption {
  const result = typeof option === 'string' ? { value: option, label: option } : option
  return result
}

const styles = StyleSheet.create({
  container: { gap: 2 },
  label: { fontSize: 14, color: '#000000' },
  box: {
    minHeight: MySelect_height,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    backgroundColor: '#ffffff'
  },
  disabled: { opacity: 0.5 },
  text: { flex: 1, fontSize: 14, color: '#000000' },
  arrow: { fontSize: 16, color: '#6b7280' },
  topRow: { borderBottomWidth: 1, borderBottomColor: '#d1d5db' },
  row: {
    minHeight: MySelect_rowMinHeight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  tick: { width: 20, height: 20, alignItems: 'center', justifyContent: 'center' },
  tickBox: { borderWidth: 1, borderRadius: 4, borderColor: '#6b7280' },
  tickText: { fontSize: 14, lineHeight: 18, color: '#000000' },
  noRows: { fontSize: 14, color: '#6b7280', paddingVertical: 12 }
})

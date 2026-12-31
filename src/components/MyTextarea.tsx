//==============================================================================================
//  1) DESCRIPTION
//    MyTextarea — input for several lines of text, with MyInput's outline. It grows as the text
//    does.
//
//    Parameters:
//      value        — the text shown
//      onChangeText — called with the new text at every keystroke
//      rows         — the lines it has room for to start with; defaults to MyTextarea_dftRows
//      disabled     — fades it and stops typing; defaults to false
//      borderColor  — the outline; defaults to MyInput_dftBorderColor
//      fonts        — the font names; defaults to App_dftFonts
//      ...rest      — all other React Native TextInput props, except style
//
//  3) CHANGE HISTORY
//    2026-12-31 — new, from rs7-shared's MyTextarea
//==============================================================================================

import { StyleSheet, TextInput, type TextInputProps } from 'react-native'

import {
  App_dftFonts,
  MyInput_dftBorderColor,
  MyTextarea_dftRows,
  MyTextarea_rowHeight,
  type AppFonts
} from '../constants'

type OwnProps = 'style' | 'value' | 'onChangeText' | 'rows' | 'multiline' | 'numberOfLines'

type Props = Omit<TextInputProps, OwnProps> & {
  value: string
  onChangeText: (value: string) => void
  rows?: number
  disabled?: boolean
  borderColor?: string
  fonts?: AppFonts
}

const PADDING_VERTICAL = 8
const BORDER_WIDTH = 1

export function MyTextarea(props: Props) {
  const {
    rows = MyTextarea_dftRows,
    disabled = false,
    borderColor = MyInput_dftBorderColor,
    fonts = App_dftFonts,
    ...rest
  } = props

  const minHeight = rows * MyTextarea_rowHeight + 2 * (PADDING_VERTICAL + BORDER_WIDTH)
  const disabledProps = disabled ? { editable: false, 'aria-disabled': true } : {}
  const inputStyle = [
    styles.input,
    { minHeight, borderColor, fontFamily: fonts.regular },
    disabled && styles.disabled
  ]

  return <TextInput {...rest} {...disabledProps} multiline style={inputStyle} />
}

const styles = StyleSheet.create({
  input: {
    borderWidth: BORDER_WIDTH,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: PADDING_VERTICAL,
    fontSize: 14,
    textAlignVertical: 'top',
    color: '#000000',
    backgroundColor: '#ffffff'
  },
  disabled: { opacity: 0.5 }
})

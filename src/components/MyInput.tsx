//==============================================================================================
//  1) DESCRIPTION
//    MyInput — text input with a blue outline
//
//    Parameters:
//      value        — the text shown
//      onChangeText — called with the new text at every keystroke
//      disabled     — fades it and stops typing; defaults to false
//      borderColor  — the outline; defaults to MyInput_dftBorderColor
//      fonts        — the font names; defaults to App_dftFonts
//      ...rest      — all other React Native TextInput props, except style
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyInput
//    2026-12-31 — optional disabled; grows with large text instead of having a fixed height
//==============================================================================================

import { StyleSheet, TextInput, type TextInputProps } from 'react-native'

import { App_dftFonts, MyInput_dftBorderColor, MyInput_height, type AppFonts } from '../constants'

type Props = Omit<TextInputProps, 'style' | 'value' | 'onChangeText'> & {
  value: string
  onChangeText: (value: string) => void
  disabled?: boolean
  borderColor?: string
  fonts?: AppFonts
}

export function MyInput(props: Props) {
  const {
    disabled = false,
    borderColor = MyInput_dftBorderColor,
    fonts = App_dftFonts,
    ...rest
  } = props

  const disabledProps = disabled ? { editable: false, 'aria-disabled': true } : {}
  const inputStyle = [
    styles.input,
    { borderColor, fontFamily: fonts.regular },
    disabled && styles.disabled
  ]

  return <TextInput {...rest} {...disabledProps} style={inputStyle} />
}

const styles = StyleSheet.create({
  input: {
    minHeight: MyInput_height,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 0,
    fontSize: 14,
    color: '#000000',
    backgroundColor: '#ffffff'
  },
  disabled: { opacity: 0.5 }
})

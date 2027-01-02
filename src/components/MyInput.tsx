//==============================================================================================
//  1) DESCRIPTION
//    MyInput — text input with a blue outline
//
//    Parameters:
//      value        — the text shown
//      onChangeText — called with the new text at every keystroke
//      disabled     — fades it and stops typing; defaults to false
//      borderColor  — the outline; defaults to MyInput_dftBorderColor
//      height       — its height, unless large text needs more
//      fontSize, textColor, backgroundColor, paddingHorizontal — the text, the inside, and the
//                     space at each side. These five default to the MyInput_ constant of the same
//                     name
//      fonts        — the font names; defaults to App_dftFonts
//      ...rest      — all other React Native TextInput props, except style
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyInput
//    2026-12-31 — optional disabled; grows with large text instead of having a fixed height
//    2027-01-02 — optional height, fontSize, textColor, backgroundColor and paddingHorizontal
//==============================================================================================

import { StyleSheet, TextInput, type TextInputProps } from 'react-native'

import {
  App_dftFonts,
  MyInput_backgroundColor,
  MyInput_dftBorderColor,
  MyInput_fontSize,
  MyInput_height,
  MyInput_paddingHorizontal,
  MyInput_textColor,
  type AppFonts
} from '../constants'

type Props = Omit<TextInputProps, 'style' | 'value' | 'onChangeText'> & {
  value: string
  onChangeText: (value: string) => void
  disabled?: boolean
  borderColor?: string
  height?: number
  fontSize?: number
  textColor?: string
  backgroundColor?: string
  paddingHorizontal?: number
  fonts?: AppFonts
}

export function MyInput(props: Props) {
  const {
    disabled = false,
    borderColor = MyInput_dftBorderColor,
    height = MyInput_height,
    fontSize = MyInput_fontSize,
    textColor = MyInput_textColor,
    backgroundColor = MyInput_backgroundColor,
    paddingHorizontal = MyInput_paddingHorizontal,
    fonts = App_dftFonts,
    ...rest
  } = props

  const disabledProps = disabled ? { editable: false, 'aria-disabled': true } : {}
  const inputStyle = [
    styles.input,
    { minHeight: height, paddingHorizontal, borderColor, backgroundColor },
    { fontFamily: fonts.regular, fontSize, color: textColor },
    disabled && styles.disabled
  ]

  return <TextInput {...rest} {...disabledProps} style={inputStyle} />
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 6,
    paddingVertical: 0
  },
  disabled: { opacity: 0.5 }
})

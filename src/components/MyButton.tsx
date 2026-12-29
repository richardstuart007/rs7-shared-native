//==============================================================================================
//  1) DESCRIPTION
//    MyButton — a button: white text on blue
//
//    Parameters:
//      children        — the button's text
//      onPress         — tap on the button
//      disabled        — fades it and ignores taps; defaults to false
//      backgroundColor — its colour; defaults to MyButton_dftBackgroundColor
//      fonts           — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyButton
//==============================================================================================

import { Pressable, StyleSheet, Text } from 'react-native'

import {
  App_dftFonts,
  MyButton_dftBackgroundColor,
  MyButton_minHeight,
  type AppFonts
} from '../constants'

type Props = {
  children: string
  onPress: () => void
  disabled?: boolean
  backgroundColor?: string
  fonts?: AppFonts
}

export function MyButton(props: Props) {
  const {
    children,
    onPress,
    disabled = false,
    backgroundColor = MyButton_dftBackgroundColor,
    fonts = App_dftFonts
  } = props

  const buttonStyle = [styles.button, { backgroundColor }, disabled && styles.disabled]
  const textStyle = [styles.text, { fontFamily: fonts.bold }]

  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole='button' style={buttonStyle}>
      <Text style={textStyle}>{children}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    minHeight: MyButton_minHeight,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    paddingHorizontal: 14
  },
  disabled: { opacity: 0.5 },
  text: { fontSize: 14, color: '#ffffff' }
})

//==============================================================================================
//  1) DESCRIPTION
//    MyButton — a button: white text on blue
//
//    Parameters:
//      children                — the button's text
//      onPress                 — tap on the button
//      disabled                — fades it and ignores taps; defaults to false
//      backgroundColor         — its colour; defaults to MyButton_dftBackgroundColor
//      disabledBackgroundColor — its colour when disabled, solid instead of faded; defaults to
//                                undefined, which fades it
//      size                    — its padding, font size and minimum height (none when minHeight
//                                is left out); defaults to MyButton_dftSize
//      textColor               — its text; defaults to MyButton_textColor
//      borderRadius            — its corners; defaults to MyButton_borderRadius
//      fonts                   — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyButton
//    2026-12-30 — optional size and disabledBackgroundColor props (default look unchanged)
//    2027-01-02 — optional textColor and borderRadius
//==============================================================================================

import { Pressable, StyleSheet, Text } from 'react-native'

import {
  App_dftFonts,
  MyButton_borderRadius,
  MyButton_dftBackgroundColor,
  MyButton_dftSize,
  MyButton_textColor,
  type AppFonts,
  type MyButtonSize
} from '../constants'

type Props = {
  children: string
  onPress: () => void
  disabled?: boolean
  backgroundColor?: string
  disabledBackgroundColor?: string
  size?: MyButtonSize
  textColor?: string
  borderRadius?: number
  fonts?: AppFonts
}

export function MyButton(props: Props) {
  const {
    children,
    onPress,
    disabled = false,
    backgroundColor = MyButton_dftBackgroundColor,
    disabledBackgroundColor,
    size = MyButton_dftSize,
    textColor = MyButton_textColor,
    borderRadius = MyButton_borderRadius,
    fonts = App_dftFonts
  } = props

  const { paddingVertical, paddingHorizontal, fontSize, minHeight } = size
  const sizeStyle = { paddingVertical, paddingHorizontal, minHeight, borderRadius }

  const isFaded = disabled && disabledBackgroundColor === undefined
  const shownBackgroundColor = disabled
    ? (disabledBackgroundColor ?? backgroundColor)
    : backgroundColor
  const colorStyle = { backgroundColor: shownBackgroundColor }

  const buttonStyle = [styles.button, sizeStyle, colorStyle, isFaded && styles.disabled]
  const textStyle = { fontFamily: fonts.bold, fontSize, color: textColor }

  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole='button' style={buttonStyle}>
      <Text style={textStyle}>{children}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  disabled: { opacity: 0.5 }
})

//==============================================================================================
//  1) DESCRIPTION
//    MyLoadingMessage — a turning circle with a line of text above it and an optional one below
//
//    Parameters:
//      message1 — the line above; defaults to 'Please wait...'
//      message2 — the line below; defaults to empty, which leaves it out
//      color    — the circle's colour; defaults to MyLoadingMessage_dftColor
//      spinnerSize — the circle's size: 'small', 'large', or a number, which works on Android only
//      fontSize, textColor, gap, padding — the text, and the space between and around
//                 These five default to the MyLoadingMessage_ constant of the same name
//      fonts    — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-31 — new, from rs7-shared's MyLoadingMessage, with React Native's own circle instead
//                 of the hourglass
//    2027-01-02 — optional spinnerSize, fontSize, textColor, gap and padding
//==============================================================================================

import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'

import {
  App_dftFonts,
  MyLoadingMessage_dftColor,
  MyLoadingMessage_fontSize,
  MyLoadingMessage_gap,
  MyLoadingMessage_padding,
  MyLoadingMessage_spinnerSize,
  MyLoadingMessage_textColor,
  type AppFonts
} from '../constants'

type Props = {
  message1?: string
  message2?: string
  color?: string
  spinnerSize?: 'small' | 'large' | number
  fontSize?: number
  textColor?: string
  gap?: number
  padding?: number
  fonts?: AppFonts
}

export function MyLoadingMessage(props: Props) {
  const {
    message1 = 'Please wait...',
    message2 = '',
    color = MyLoadingMessage_dftColor,
    spinnerSize = MyLoadingMessage_spinnerSize,
    fontSize = MyLoadingMessage_fontSize,
    textColor = MyLoadingMessage_textColor,
    gap = MyLoadingMessage_gap,
    padding = MyLoadingMessage_padding,
    fonts = App_dftFonts
  } = props

  const showMessage2 = message2 !== ''
  const containerStyle = [styles.container, { gap, padding }]
  const messageStyle = [styles.message, { fontFamily: fonts.regular, fontSize, color: textColor }]

  return (
    <View style={containerStyle}>
      <Text style={messageStyle}>{message1}</Text>
      <ActivityIndicator size={spinnerSize} color={color} />
      {showMessage2 && <Text style={messageStyle}>{message2}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { alignItems: 'center' },
  message: { textAlign: 'center' }
})

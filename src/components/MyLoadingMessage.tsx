//==============================================================================================
//  1) DESCRIPTION
//    MyLoadingMessage — a turning circle with a line of text above it and an optional one below
//
//    Parameters:
//      message1 — the line above; defaults to 'Please wait...'
//      message2 — the line below; defaults to empty, which leaves it out
//      color    — the circle's colour; defaults to MyLoadingMessage_dftColor
//      fonts    — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-31 — new, from rs7-shared's MyLoadingMessage, with React Native's own circle instead
//                 of the hourglass
//==============================================================================================

import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'

import { App_dftFonts, MyLoadingMessage_dftColor, type AppFonts } from '../constants'

type Props = {
  message1?: string
  message2?: string
  color?: string
  fonts?: AppFonts
}

export function MyLoadingMessage(props: Props) {
  const {
    message1 = 'Please wait...',
    message2 = '',
    color = MyLoadingMessage_dftColor,
    fonts = App_dftFonts
  } = props

  const showMessage2 = message2 !== ''
  const messageStyle = [styles.message, { fontFamily: fonts.regular }]

  return (
    <View style={styles.container}>
      <Text style={messageStyle}>{message1}</Text>
      <ActivityIndicator size='large' color={color} />
      {showMessage2 && <Text style={messageStyle}>{message2}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 10, padding: 12 },
  message: { fontSize: 14, color: '#000000', textAlign: 'center' }
})

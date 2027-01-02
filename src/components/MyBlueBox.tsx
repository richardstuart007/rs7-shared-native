//==============================================================================================
//  1) DESCRIPTION
//    MyBlueBox — the light blue box with a blue outline and black text that names what is open
//    (e.g. the active player, or the question set in use). The box itself is not tappable; a
//    screen that needs that wraps it in a Pressable.
//
//    Parameters:
//      label           — optional small plain text before the name, on its line ('Player:')
//      title           — the bold name; a long one wraps
//      buttonLabel     — optional button drawn right after the name, about as high as its
//                        letters ('Change')
//      detail          — optional second line
//      backgroundColor — the box's colour; defaults to MyBlueBox_dftBackgroundColor
//      accentColor     — the outline and button colour; defaults to MyBlueBox_dftAccentColor
//      textColor       — all its text except the button's
//      titleFontSize, titleLineHeight — the name; change the two together
//      fontSize        — the label and the second line
//      buttonTextColor — the button's text
//      paddingVertical, paddingHorizontal — space inside the box
//                        These seven default to the MyBlueBox_ constant of the same name
//      fonts           — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from the native apps' own copies; the colours and fonts are props
//    2026-12-30 — renamed from BlueBox: shared components start with My
//    2027-01-02 — optional props for its text, text colours and padding
//==============================================================================================

import { StyleSheet, Text, View } from 'react-native'

import {
  App_dftFonts,
  MyBlueBox_buttonHeight,
  MyBlueBox_buttonTextColor,
  MyBlueBox_dftAccentColor,
  MyBlueBox_dftBackgroundColor,
  MyBlueBox_fontSize,
  MyBlueBox_paddingHorizontal,
  MyBlueBox_paddingVertical,
  MyBlueBox_textColor,
  MyBlueBox_titleFontSize,
  MyBlueBox_titleLineHeight,
  type AppFonts
} from '../constants'

type Props = {
  label?: string
  title: string
  buttonLabel?: string
  detail?: string
  backgroundColor?: string
  accentColor?: string
  textColor?: string
  titleFontSize?: number
  titleLineHeight?: number
  fontSize?: number
  buttonTextColor?: string
  paddingVertical?: number
  paddingHorizontal?: number
  fonts?: AppFonts
}

export default function MyBlueBox(props: Props) {
  const {
    label,
    title,
    buttonLabel,
    detail,
    backgroundColor = MyBlueBox_dftBackgroundColor,
    accentColor = MyBlueBox_dftAccentColor,
    textColor = MyBlueBox_textColor,
    titleFontSize = MyBlueBox_titleFontSize,
    titleLineHeight = MyBlueBox_titleLineHeight,
    fontSize = MyBlueBox_fontSize,
    buttonTextColor = MyBlueBox_buttonTextColor,
    paddingVertical = MyBlueBox_paddingVertical,
    paddingHorizontal = MyBlueBox_paddingHorizontal,
    fonts = App_dftFonts
  } = props

  const showLabel = label !== undefined
  const labelText = `${label} `
  const showButton = buttonLabel !== undefined
  const showDetail = detail !== undefined

  const boxStyle = [
    styles.box,
    { borderColor: accentColor, backgroundColor, paddingVertical, paddingHorizontal }
  ]
  const titleStyle = [
    styles.title,
    {
      fontFamily: fonts.bold,
      fontSize: titleFontSize,
      lineHeight: titleLineHeight,
      color: textColor
    }
  ]
  const labelStyle = { fontFamily: fonts.regular, fontSize }
  const buttonStyle = [styles.button, { backgroundColor: accentColor }]
  const buttonTextStyle = [styles.buttonText, { fontFamily: fonts.bold, color: buttonTextColor }]
  const detailStyle = { fontFamily: fonts.regular, fontSize, color: textColor }

  return (
    <View style={boxStyle}>
      <View style={styles.titleRow}>
        <Text style={titleStyle}>
          {showLabel && <Text style={labelStyle}>{labelText}</Text>}
          {title}
        </Text>
        {showButton && (
          <View style={buttonStyle}>
            <Text style={buttonTextStyle}>{buttonLabel}</Text>
          </View>
        )}
      </View>
      {showDetail && <Text style={detailStyle}>{detail}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  box: {
    borderRadius: 8,
    borderWidth: 2,
    gap: 4
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { flexShrink: 1 },
  button: {
    height: MyBlueBox_buttonHeight,
    justifyContent: 'center',
    borderRadius: 6,
    paddingHorizontal: 12
  },
  buttonText: { fontSize: 13, lineHeight: 18 }
})

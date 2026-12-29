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
//      fonts           — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from the native apps' own copies; the colours and fonts are props
//    2026-12-30 — renamed from BlueBox: shared components start with My
//==============================================================================================

import { StyleSheet, Text, View } from 'react-native'

import {
  App_dftFonts,
  MyBlueBox_buttonHeight,
  MyBlueBox_dftAccentColor,
  MyBlueBox_dftBackgroundColor,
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
    fonts = App_dftFonts
  } = props

  const showLabel = label !== undefined
  const labelText = `${label} `
  const showButton = buttonLabel !== undefined
  const showDetail = detail !== undefined

  const boxStyle = [styles.box, { borderColor: accentColor, backgroundColor }]
  const titleStyle = [styles.title, { fontFamily: fonts.bold }]
  const labelStyle = [styles.label, { fontFamily: fonts.regular }]
  const buttonStyle = [styles.button, { backgroundColor: accentColor }]
  const buttonTextStyle = [styles.buttonText, { fontFamily: fonts.bold }]
  const detailStyle = [styles.detail, { fontFamily: fonts.regular }]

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
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 4
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: {
    flexShrink: 1,
    fontSize: 20,
    lineHeight: MyBlueBox_titleLineHeight,
    color: '#000000'
  },
  label: { fontSize: 14 },
  button: {
    height: MyBlueBox_buttonHeight,
    justifyContent: 'center',
    borderRadius: 6,
    paddingHorizontal: 12
  },
  buttonText: { fontSize: 13, lineHeight: 18, color: '#ffffff' },
  detail: { fontSize: 14, color: '#000000' }
})

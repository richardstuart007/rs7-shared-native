//==============================================================================================
//  1) DESCRIPTION
//    MyUpdateBanner — the "New version available" banner, shown at the top of the home screen when
//    a newer Android release exists. Tapping it calls onPress (e.g. opens an Update help screen).
//
//    Parameters:
//      latestVersion   — the newer release version, e.g. '1.0.2'
//      onPress         — tap on the banner
//      backgroundColor — the banner's colour; defaults to MyUpdateBanner_dftBackgroundColor
//      textColor, fontSize, paddingVertical, paddingHorizontal — its text, and the space around
//                        it. These four default to the MyUpdateBanner_ constant of the same name
//      fonts           — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    The app decides when to show it, with appVersion.ts's latestReleaseVersion and
//    isNewerVersion.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from the native apps' own copies; the colour and fonts are props
//    2026-12-30 — renamed from UpdateBanner: shared components start with My
//    2027-01-02 — optional textColor, fontSize, paddingVertical and paddingHorizontal
//    2027-01-02 — screen readers are told it is a button
//==============================================================================================

import { Pressable, StyleSheet, Text } from 'react-native'

import {
  App_dftFonts,
  MyUpdateBanner_dftBackgroundColor,
  MyUpdateBanner_fontSize,
  MyUpdateBanner_paddingHorizontal,
  MyUpdateBanner_paddingVertical,
  MyUpdateBanner_textColor,
  type AppFonts
} from '../constants'

type Props = {
  latestVersion: string
  onPress: () => void
  backgroundColor?: string
  textColor?: string
  fontSize?: number
  paddingVertical?: number
  paddingHorizontal?: number
  fonts?: AppFonts
}

export default function MyUpdateBanner(props: Props) {
  const {
    latestVersion,
    onPress,
    backgroundColor = MyUpdateBanner_dftBackgroundColor,
    textColor = MyUpdateBanner_textColor,
    fontSize = MyUpdateBanner_fontSize,
    paddingVertical = MyUpdateBanner_paddingVertical,
    paddingHorizontal = MyUpdateBanner_paddingHorizontal,
    fonts = App_dftFonts
  } = props

  const message = `New version v${latestVersion} available — tap to update`
  const bannerStyle = [styles.banner, { backgroundColor, paddingVertical, paddingHorizontal }]
  const textStyle = [styles.text, { fontFamily: fonts.bold, fontSize, color: textColor }]

  return (
    <Pressable onPress={onPress} accessibilityRole='button' style={bannerStyle}>
      <Text style={textStyle}>{message}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  banner: { borderRadius: 8 },
  text: { textAlign: 'center' }
})

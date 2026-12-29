//==============================================================================================
//  1) DESCRIPTION
//    MyUpdateBanner — the "New version available" banner, shown at the top of the home screen when
//    a newer Android release exists. Tapping it calls onPress (e.g. opens an Update help screen).
//
//    Parameters:
//      latestVersion   — the newer release version, e.g. '1.0.2'
//      onPress         — tap on the banner
//      backgroundColor — the banner's colour; defaults to MyUpdateBanner_dftBackgroundColor
//      fonts           — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    The app decides when to show it, with appVersion.ts's latestReleaseVersion and
//    isNewerVersion.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from the native apps' own copies; the colour and fonts are props
//    2026-12-30 — renamed from UpdateBanner: shared components start with My
//==============================================================================================

import { Pressable, StyleSheet, Text } from 'react-native'

import { App_dftFonts, MyUpdateBanner_dftBackgroundColor, type AppFonts } from '../constants'

type Props = {
  latestVersion: string
  onPress: () => void
  backgroundColor?: string
  fonts?: AppFonts
}

export default function MyUpdateBanner(props: Props) {
  const {
    latestVersion,
    onPress,
    backgroundColor = MyUpdateBanner_dftBackgroundColor,
    fonts = App_dftFonts
  } = props

  const message = `New version v${latestVersion} available — tap to update`
  const bannerStyle = [styles.banner, { backgroundColor }]
  const textStyle = [styles.text, { fontFamily: fonts.bold }]

  return (
    <Pressable onPress={onPress} style={bannerStyle}>
      <Text style={textStyle}>{message}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14
  },
  text: { color: '#ffffff', fontSize: 15, textAlign: 'center' }
})

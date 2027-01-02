//==============================================================================================
//  1) DESCRIPTION
//    MyAppBar — the app's own top bar: the app name in white, centred on the bar's colour (dark
//    red in the test build), with a white back arrow when there is a screen to go back to. Shown
//    on every screen through the navigator's header option (the app's _layout.tsx).
//
//    Parameters:
//      title               — the text, usually the app's name
//      showBack            — whether to show the back arrow
//      isTestBuild         — whether this is the test build; the app passes its TEST_BUILD
//      backgroundColor     — the bar's colour; defaults to MyAppBar_dftBackgroundColor
//      testBackgroundColor — its colour in the test build; defaults to
//                            MyAppBar_testDftBackgroundColor
//      onTitleLongPress    — optional; called when the title is pressed and held. Nothing on
//                            the bar shows it: apps use it to open the owner page
//      height              — its height, not counting the phone's status strip, and the size of
//                            the back arrow's tap area: keep it at 44 or more
//      titleFontSize       — the title's text
//      textColor           — the title and the back arrow
//                            These three default to the MyAppBar_ constant of the same name
//      fonts               — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    The navigator's standard bar cannot be given a height (64 on web, about 56 on Android), so
//    this bar replaces it at the same height on every device. On a phone the strip behind the
//    clock and battery (the top safe-area inset) is added above in the same colour.
//    An equal space is kept on each side of the title so it stays centred with the arrow
//    showing. The title grows with the phone's text size only as far as the bar has room for.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from the native apps' own copies; isTestBuild, the colours and the fonts
//                 are props
//    2026-12-30 — new optional onTitleLongPress
//    2026-12-30 — renamed from AppBar: shared components start with My
//    2027-01-02 — optional height, titleFontSize and textColor
//==============================================================================================

import { router } from 'expo-router'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import {
  App_dftFonts,
  MyAppBar_dftBackgroundColor,
  MyAppBar_height,
  MyAppBar_maxTextScale,
  MyAppBar_testDftBackgroundColor,
  MyAppBar_textColor,
  MyAppBar_titleFontSize,
  type AppFonts
} from '../constants'

type Props = {
  title: string
  showBack: boolean
  isTestBuild: boolean
  backgroundColor?: string
  testBackgroundColor?: string
  onTitleLongPress?: () => void
  height?: number
  titleFontSize?: number
  textColor?: string
  fonts?: AppFonts
}

export default function MyAppBar(props: Props) {
  const {
    title,
    showBack,
    isTestBuild,
    backgroundColor = MyAppBar_dftBackgroundColor,
    testBackgroundColor = MyAppBar_testDftBackgroundColor,
    onTitleLongPress,
    height = MyAppBar_height,
    titleFontSize = MyAppBar_titleFontSize,
    textColor = MyAppBar_textColor,
    fonts = App_dftFonts
  } = props
  const insets = useSafeAreaInsets()

  const barColor = isTestBuild ? testBackgroundColor : backgroundColor
  const barStyle = { backgroundColor: barColor, paddingTop: insets.top }
  const rowStyle = [styles.row, { height }]
  const sideStyle = { width: height, height }
  const arrowStyle = [styles.arrow, { color: textColor }]
  const titleAreaStyle = [styles.titleArea, { height }]
  const titleStyle = [
    styles.title,
    { fontFamily: fonts.bold, fontSize: titleFontSize, color: textColor }
  ]

  return (
    <View style={barStyle}>
      <View style={rowStyle}>
        <View style={sideStyle}>
          {showBack && (
            <Pressable
              onPress={goBack}
              style={styles.back}
              accessibilityRole='button'
              accessibilityLabel='Back'
            >
              <Text style={arrowStyle} allowFontScaling={false}>
                ←
              </Text>
            </Pressable>
          )}
        </View>
        <Pressable style={titleAreaStyle} onLongPress={onTitleLongPress} accessible={false}>
          <Text
            style={titleStyle}
            numberOfLines={1}
            maxFontSizeMultiplier={MyAppBar_maxTextScale}
            accessibilityRole='header'
          >
            {title}
          </Text>
        </Pressable>
        <View style={sideStyle} />
      </View>
    </View>
  )
}

//----------------------------------------------------------------------------------------------
//  goBack — returns to the previous screen
//----------------------------------------------------------------------------------------------
function goBack(): void {
  router.back()
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  back: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  arrow: { fontSize: 24, lineHeight: 28 },
  titleArea: { flex: 1, justifyContent: 'center' },
  title: { textAlign: 'center' }
})

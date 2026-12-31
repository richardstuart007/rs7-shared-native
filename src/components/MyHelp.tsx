//==============================================================================================
//  1) DESCRIPTION
//    MyHelp — a small "?" button that opens an explanation in a popup
//
//    Parameters:
//      title           — optional heading in the popup
//      text            — plain text; used instead of items when both are given
//      items           — several headings, each with its text
//      label           — the button's text; defaults to '?'
//      backgroundColor — the popup's colour; defaults to MyHelp_dftBackgroundColor
//      fonts           — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    The button is drawn small, to fit beside a heading, but takes taps from a larger area
//    (MyHelp_tapSize).
//    On Android that area stops at the edge of the view the button is in, so give a row holding
//    it some height.
//    The popup closes with its close button, a tap outside it, or the phone's back button.
//
//  3) CHANGE HISTORY
//    2026-12-31 — new, from rs7-shared's MyHelp, without showCloseButton and closeOnOutsideClick
//==============================================================================================

import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

import {
  App_dftFonts,
  MyHelp_color,
  MyHelp_dftBackgroundColor,
  MyHelp_size,
  MyHelp_tapSize,
  type AppFonts
} from '../constants'
import MyPopup from './MyPopup'

export type HelpItem = { heading: string; body: string }

type Props = {
  title?: string
  text?: string
  items?: HelpItem[]
  label?: string
  backgroundColor?: string
  fonts?: AppFonts
}

const HIT_SLOP = (MyHelp_tapSize - MyHelp_size) / 2

export function MyHelp(props: Props) {
  const {
    title,
    text,
    items = [],
    label = '?',
    backgroundColor = MyHelp_dftBackgroundColor,
    fonts = App_dftFonts
  } = props
  const [isOpen, setIsOpen] = useState(false)

  const showTitle = Boolean(title)
  const showText = Boolean(text)
  const shownItems = showText ? [] : items
  const accessibilityLabel = ['Help', title].filter(Boolean).join(', ')

  const buttonTextStyle = [styles.buttonText, { fontFamily: fonts.bold }]
  const titleStyle = [styles.title, { fontFamily: fonts.bold }]
  const headingStyle = [styles.body, { fontFamily: fonts.bold }]
  const bodyStyle = [styles.body, { fontFamily: fonts.regular }]

  return (
    <>
      <Pressable
        onPress={() => setIsOpen(true)}
        hitSlop={HIT_SLOP}
        accessibilityRole='button'
        accessibilityLabel={accessibilityLabel}
        style={styles.button}
      >
        <Text style={buttonTextStyle}>{label}</Text>
      </Pressable>
      <MyPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        backgroundColor={backgroundColor}
        closeOnBackdropClick
      >
        <View style={styles.content}>
          {showTitle && <Text style={titleStyle}>{title}</Text>}
          {showText && <Text style={bodyStyle}>{text}</Text>}
          {shownItems.map(({ heading, body }) => (
            <View key={heading}>
              <Text style={headingStyle}>{heading}</Text>
              <Text style={bodyStyle}>{body}</Text>
            </View>
          ))}
        </View>
      </MyPopup>
    </>
  )
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'center',
    minWidth: MyHelp_size,
    minHeight: MyHelp_size,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: MyHelp_size / 2,
    borderColor: MyHelp_color,
    paddingHorizontal: 6
  },
  buttonText: { fontSize: 13, color: MyHelp_color },
  content: { gap: 10 },
  title: { fontSize: 16, color: MyHelp_color },
  body: { fontSize: 14, color: '#000000' }
})

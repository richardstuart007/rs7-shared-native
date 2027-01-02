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
//      color           — the button and the popup's title
//      size            — the button's width and height
//      buttonFontSize, titleFontSize, fontSize — the button's text, the title and the other text
//      textColor       — the other text
//      gap             — space between the popup's paragraphs
//                        These all default to the MyHelp_ constant of the same name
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
//    2027-01-02 — optional props for the button's size and colour, and the text
//==============================================================================================

import { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

import {
  App_dftFonts,
  MyHelp_buttonFontSize,
  MyHelp_color,
  MyHelp_dftBackgroundColor,
  MyHelp_fontSize,
  MyHelp_gap,
  MyHelp_size,
  MyHelp_tapSize,
  MyHelp_textColor,
  MyHelp_titleFontSize,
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
  color?: string
  size?: number
  buttonFontSize?: number
  titleFontSize?: number
  fontSize?: number
  textColor?: string
  gap?: number
  fonts?: AppFonts
}

export function MyHelp(props: Props) {
  const {
    title,
    text,
    items = [],
    label = '?',
    backgroundColor = MyHelp_dftBackgroundColor,
    color = MyHelp_color,
    size = MyHelp_size,
    buttonFontSize = MyHelp_buttonFontSize,
    titleFontSize = MyHelp_titleFontSize,
    fontSize = MyHelp_fontSize,
    textColor = MyHelp_textColor,
    gap = MyHelp_gap,
    fonts = App_dftFonts
  } = props
  const [isOpen, setIsOpen] = useState(false)

  const showTitle = Boolean(title)
  const showText = Boolean(text)
  const shownItems = showText ? [] : items
  const accessibilityLabel = ['Help', title].filter(Boolean).join(', ')

  //
  //  A button as large as the tap area needs nothing added around it
  //
  const hitSlop = Math.max(0, (MyHelp_tapSize - size) / 2)
  const buttonStyle = [
    styles.button,
    { minWidth: size, minHeight: size, borderRadius: size / 2, borderColor: color }
  ]
  const buttonTextStyle = { fontFamily: fonts.bold, fontSize: buttonFontSize, color }
  const contentStyle = { gap }
  const titleStyle = { fontFamily: fonts.bold, fontSize: titleFontSize, color }
  const headingStyle = { fontFamily: fonts.bold, fontSize, color: textColor }
  const bodyStyle = { fontFamily: fonts.regular, fontSize, color: textColor }

  return (
    <>
      <Pressable
        onPress={() => setIsOpen(true)}
        hitSlop={hitSlop}
        accessibilityRole='button'
        accessibilityLabel={accessibilityLabel}
        style={buttonStyle}
      >
        <Text style={buttonTextStyle}>{label}</Text>
      </Pressable>
      <MyPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        backgroundColor={backgroundColor}
        closeOnBackdropClick
      >
        <View style={contentStyle}>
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
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    paddingHorizontal: 6
  }
})

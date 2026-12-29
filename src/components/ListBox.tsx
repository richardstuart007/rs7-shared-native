//==============================================================================================
//  1) DESCRIPTION
//    ListBox — the pale green, outlined box around a list of rows (ListRow, or the app's own).
//    The box itself is not tappable; the rows inside it are.
//
//    Parameters:
//      heading         — optional bold title at the top of the box
//      children        — the rows
//      borderColor     — the outline; defaults to ListBox_dftBorderColor
//      backgroundColor — the box's colour; defaults to ListBox_dftBackgroundColor
//      headingColor    — the heading's colour; defaults to ListBox_headingDftColor
//      fonts           — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from the native apps' own copies; the colours and fonts are props
//==============================================================================================

import type { ReactNode } from 'react'
import { StyleSheet, Text, View } from 'react-native'

import {
  App_dftFonts,
  ListBox_dftBackgroundColor,
  ListBox_dftBorderColor,
  ListBox_headingDftColor,
  type AppFonts
} from '../constants'

type Props = {
  heading?: string
  children: ReactNode
  borderColor?: string
  backgroundColor?: string
  headingColor?: string
  fonts?: AppFonts
}

export default function ListBox(props: Props) {
  const {
    heading,
    children,
    borderColor = ListBox_dftBorderColor,
    backgroundColor = ListBox_dftBackgroundColor,
    headingColor = ListBox_headingDftColor,
    fonts = App_dftFonts
  } = props

  const showHeading = heading !== undefined
  const boxStyle = [styles.box, { borderColor, backgroundColor }]
  const headingStyle = [styles.heading, { fontFamily: fonts.bold, color: headingColor }]

  return (
    <View style={boxStyle}>
      {showHeading && <Text style={headingStyle}>{heading}</Text>}
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  box: {
    gap: 10,
    borderRadius: 8,
    borderWidth: 2,
    padding: 12
  },
  heading: { fontSize: 16 }
})

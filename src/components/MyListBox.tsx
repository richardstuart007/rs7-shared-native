//==============================================================================================
//  1) DESCRIPTION
//    MyListBox — the pale green, outlined box around a list of rows (MyListRow, or the app's own).
//    The box itself is not tappable, except its heading when collapsible; a row inside it is when
//    given onPress.
//
//    Parameters:
//      heading         — optional bold title at the top of the box
//      children        — the rows
//      collapsible     — whether tapping the heading closes and opens the box; needs a heading;
//                        defaults to false
//      defaultOpen     — whether a collapsible box starts open; defaults to true
//      borderColor     — the outline; defaults to MyListBox_dftBorderColor
//      backgroundColor — the box's colour; defaults to MyListBox_dftBackgroundColor
//      headingColor    — the heading's colour; defaults to MyListBox_headingDftColor
//      headingFontSize — the heading's text
//      gap             — space between the rows
//      padding         — space inside the outline; the whole of it at the heading takes the tap
//      borderRadius, borderWidth — the outline's corners and thickness
//                        These five default to the MyListBox_ constant of the same name
//      fonts           — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from the native apps' own copies; the colours and fonts are props
//    2026-12-30 — renamed from ListBox: shared components start with My
//    2026-12-31 — optional collapsible and defaultOpen, from rs7-shared's MyBox
//    2027-01-02 — optional headingFontSize, gap, padding, borderRadius and borderWidth
//==============================================================================================

import { useState, type ReactNode } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'

import {
  App_dftFonts,
  MyListBox_borderRadius,
  MyListBox_borderWidth,
  MyListBox_dftBackgroundColor,
  MyListBox_dftBorderColor,
  MyListBox_gap,
  MyListBox_headingDftColor,
  MyListBox_headingFontSize,
  MyListBox_padding,
  type AppFonts
} from '../constants'

type Props = {
  heading?: string
  children: ReactNode
  collapsible?: boolean
  defaultOpen?: boolean
  borderColor?: string
  backgroundColor?: string
  headingColor?: string
  headingFontSize?: number
  gap?: number
  padding?: number
  borderRadius?: number
  borderWidth?: number
  fonts?: AppFonts
}

export default function MyListBox(props: Props) {
  const {
    heading,
    children,
    collapsible = false,
    defaultOpen = true,
    borderColor = MyListBox_dftBorderColor,
    backgroundColor = MyListBox_dftBackgroundColor,
    headingColor = MyListBox_headingDftColor,
    headingFontSize = MyListBox_headingFontSize,
    gap = MyListBox_gap,
    padding = MyListBox_padding,
    borderRadius = MyListBox_borderRadius,
    borderWidth = MyListBox_borderWidth,
    fonts = App_dftFonts
  } = props

  const [isOpen, setIsOpen] = useState(defaultOpen)

  const hasHeading = heading !== undefined
  const showToggle = hasHeading && collapsible
  const showHeading = hasHeading && !collapsible
  const showChildren = isOpen || !showToggle
  const chevron = isOpen ? '▾' : '▸'
  const accessibilityState = { expanded: isOpen }
  const boxStyle = { gap, padding, borderRadius, borderWidth, borderColor, backgroundColor }
  const headingStyle = { fontFamily: fonts.bold, fontSize: headingFontSize, color: headingColor }
  const chevronStyle = [styles.chevron, { color: headingColor }]

  //
  //  The heading's hitSlop is the box's own padding, so the whole edge around it takes the tap
  //
  return (
    <View style={boxStyle}>
      {showHeading && <Text style={headingStyle}>{heading}</Text>}
      {showToggle && (
        <Pressable
          onPress={() => setIsOpen(!isOpen)}
          hitSlop={padding}
          accessibilityRole='button'
          accessibilityLabel={heading}
          accessibilityState={accessibilityState}
          style={styles.toggle}
        >
          <Text style={headingStyle}>{heading}</Text>
          <Text style={chevronStyle} allowFontScaling={false}>
            {chevron}
          </Text>
        </Pressable>
      )}
      {showChildren && children}
    </View>
  )
}

const styles = StyleSheet.create({
  toggle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  chevron: { fontSize: 18 }
})

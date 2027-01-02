//==============================================================================================
//  1) DESCRIPTION
//    MyConfirmDialog — asks the user to confirm something before it is done: No or Yes
//
//    Parameters:
//      confirmDialog    — isOpen, title, subTitle, up to six optional lines of detail (line1 to
//                         line6), and onConfirm, called by "Yes"
//      setConfirmDialog — used to close the dialog on "No", the close button and the phone's
//                         back button
//      backgroundColor, maxWidth — passed to MyPopup
//      warningColor     — the line under the title
//      yesButtonColor, noButtonColor, buttonSize — the two buttons
//      titleFontSize    — the title's
//      fontSize         — that of the other lines
//      textColor        — the title and the lines of detail
//      gap              — space between the lines
//      buttonsGap, buttonsMarginTop — space between the buttons, and extra space above them
//                         These all default to the MyConfirmDialog_ constant of the same name
//      fonts            — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    "Yes" does not close the dialog: onConfirm does that, as in rs7-shared. It
//    should close the dialog first and then do the work, or a second tap on "Yes" runs it again.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyConfirmDialog, without its extra lines
//    2026-12-31 — optional line1 to line6
//    2027-01-02 — optional props for its colours, sizes, spacing and maximum width
//==============================================================================================

import { StyleSheet, Text, View, type DimensionValue } from 'react-native'

import {
  App_dftFonts,
  MyConfirmDialog_backgroundColor,
  MyConfirmDialog_buttonSize,
  MyConfirmDialog_buttonsGap,
  MyConfirmDialog_buttonsMarginTop,
  MyConfirmDialog_fontSize,
  MyConfirmDialog_gap,
  MyConfirmDialog_maxWidth,
  MyConfirmDialog_noButtonColor,
  MyConfirmDialog_textColor,
  MyConfirmDialog_titleFontSize,
  MyConfirmDialog_warningColor,
  MyConfirmDialog_yesButtonColor,
  type AppFonts,
  type MyButtonSize
} from '../constants'
import { MyButton } from './MyButton'
import MyPopup from './MyPopup'

export type ConfirmDialogInt = {
  isOpen: boolean
  title: string
  subTitle: string
  line1?: string
  line2?: string
  line3?: string
  line4?: string
  line5?: string
  line6?: string
  onConfirm: () => void | Promise<void>
}

type Props = {
  confirmDialog: ConfirmDialogInt
  setConfirmDialog: (confirmDialog: ConfirmDialogInt) => void
  backgroundColor?: string
  maxWidth?: DimensionValue
  warningColor?: string
  yesButtonColor?: string
  noButtonColor?: string
  buttonSize?: MyButtonSize
  titleFontSize?: number
  fontSize?: number
  textColor?: string
  gap?: number
  buttonsGap?: number
  buttonsMarginTop?: number
  fonts?: AppFonts
}

export function MyConfirmDialog(props: Props) {
  const {
    confirmDialog,
    setConfirmDialog,
    backgroundColor = MyConfirmDialog_backgroundColor,
    maxWidth = MyConfirmDialog_maxWidth,
    warningColor = MyConfirmDialog_warningColor,
    yesButtonColor = MyConfirmDialog_yesButtonColor,
    noButtonColor = MyConfirmDialog_noButtonColor,
    buttonSize = MyConfirmDialog_buttonSize,
    titleFontSize = MyConfirmDialog_titleFontSize,
    fontSize = MyConfirmDialog_fontSize,
    textColor = MyConfirmDialog_textColor,
    gap = MyConfirmDialog_gap,
    buttonsGap = MyConfirmDialog_buttonsGap,
    buttonsMarginTop = MyConfirmDialog_buttonsMarginTop,
    fonts = App_dftFonts
  } = props
  const { isOpen, title, subTitle, onConfirm } = confirmDialog
  const { line1, line2, line3, line4, line5, line6 } = confirmDialog

  const optionalLines = [line1, line2, line3, line4, line5, line6]
    .map((line, index) => ({ key: `line${index + 1}`, line }))
    .filter(({ line }) => line !== undefined)

  const contentStyle = [styles.content, { gap }]
  const titleStyle = [
    styles.text,
    { fontFamily: fonts.bold, fontSize: titleFontSize, color: textColor }
  ]
  const subTitleStyle = [styles.text, { fontFamily: fonts.regular, fontSize, color: warningColor }]
  const lineStyle = [styles.text, { fontFamily: fonts.regular, fontSize, color: textColor }]
  const buttonsStyle = [styles.buttons, { gap: buttonsGap, marginTop: buttonsMarginTop }]

  return (
    <MyPopup
      isOpen={isOpen}
      onClose={handleClose}
      backgroundColor={backgroundColor}
      maxWidth={maxWidth}
    >
      <View style={contentStyle}>
        <Text style={titleStyle}>{title}</Text>
        <Text style={subTitleStyle}>{subTitle}</Text>
        {optionalLines.map(({ key, line }) => (
          <Text key={key} style={lineStyle}>
            {line}
          </Text>
        ))}
        <View style={buttonsStyle}>
          <MyButton
            onPress={handleClose}
            backgroundColor={noButtonColor}
            size={buttonSize}
            fonts={fonts}
          >
            No
          </MyButton>
          <MyButton
            onPress={onConfirm}
            backgroundColor={yesButtonColor}
            size={buttonSize}
            fonts={fonts}
          >
            Yes
          </MyButton>
        </View>
      </View>
    </MyPopup>
  )

  //----------------------------------------------------------------------------------------------
  //  handleClose — closes the dialog without doing anything
  //----------------------------------------------------------------------------------------------
  function handleClose(): void {
    setConfirmDialog({ ...confirmDialog, isOpen: false })
  }
}

const styles = StyleSheet.create({
  content: { alignItems: 'center' },
  text: { textAlign: 'center' },
  buttons: { flexDirection: 'row' }
})

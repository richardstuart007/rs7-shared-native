//==============================================================================================
//  1) DESCRIPTION
//    MyConfirmDialog — asks the user to confirm something before it is done: No or Yes
//
//    Parameters:
//      confirmDialog    — isOpen, title, subTitle, and onConfirm, called by "Yes"
//      setConfirmDialog — used to close the dialog on "No", the close button and the phone's
//                         back button
//      fonts            — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    "Yes" does not close the dialog: onConfirm does that, as in rs7-shared.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyConfirmDialog, without its extra lines
//==============================================================================================

import { StyleSheet, Text, View } from 'react-native'

import {
  App_dftFonts,
  MyConfirmDialog_warningColor,
  MyConfirmDialog_yesButtonColor,
  type AppFonts
} from '../constants'
import { MyButton } from './MyButton'
import MyPopup from './MyPopup'

export type ConfirmDialogInt = {
  isOpen: boolean
  title: string
  subTitle: string
  onConfirm: () => void | Promise<void>
}

type Props = {
  confirmDialog: ConfirmDialogInt
  setConfirmDialog: (confirmDialog: ConfirmDialogInt) => void
  fonts?: AppFonts
}

export function MyConfirmDialog(props: Props) {
  const { confirmDialog, setConfirmDialog, fonts = App_dftFonts } = props
  const { isOpen, title, subTitle, onConfirm } = confirmDialog

  const titleStyle = [styles.title, { fontFamily: fonts.bold }]
  const subTitleStyle = [styles.subTitle, { fontFamily: fonts.regular }]

  return (
    <MyPopup isOpen={isOpen} onClose={handleClose}>
      <View style={styles.content}>
        <Text style={titleStyle}>{title}</Text>
        <Text style={subTitleStyle}>{subTitle}</Text>
        <View style={styles.buttons}>
          <MyButton onPress={handleClose} fonts={fonts}>
            No
          </MyButton>
          <MyButton
            onPress={onConfirm}
            backgroundColor={MyConfirmDialog_yesButtonColor}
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
  content: { alignItems: 'center', gap: 8 },
  title: { fontSize: 18, color: '#000000', textAlign: 'center' },
  subTitle: { fontSize: 14, color: MyConfirmDialog_warningColor, textAlign: 'center' },
  buttons: { flexDirection: 'row', gap: 24, marginTop: 8 }
})

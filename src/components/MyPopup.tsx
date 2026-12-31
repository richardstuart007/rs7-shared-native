//==============================================================================================
//  1) DESCRIPTION
//    MyPopup — a panel over the whole screen, with a close button. Its content scrolls.
//
//    Parameters:
//      isOpen          — whether the popup shows at all
//      onClose         — called by the close button and by the phone's own back button
//      children        — the panel's content
//      backgroundColor — the panel's colour; defaults to MyPopup_dftBackgroundColor
//      closeOnBackdropClick — whether a tap outside the panel calls onClose too; defaults to false
//      keyboardShouldPersistTaps — optional, passed to the ScrollView: see MyScreenScroll
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyPopup
//    2026-12-31 — optional closeOnBackdropClick and keyboardShouldPersistTaps
//==============================================================================================

import type { ReactNode } from 'react'
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ScrollViewProps
} from 'react-native'

import {
  MyPopup_closeButtonSize,
  MyPopup_dftBackgroundColor,
  MyPopup_overlayColor
} from '../constants'

type Props = {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  backgroundColor?: string
  closeOnBackdropClick?: boolean
  keyboardShouldPersistTaps?: ScrollViewProps['keyboardShouldPersistTaps']
}

export default function MyPopup(props: Props) {
  const {
    isOpen,
    onClose,
    children,
    backgroundColor = MyPopup_dftBackgroundColor,
    closeOnBackdropClick = false,
    keyboardShouldPersistTaps
  } = props
  const panelStyle = [styles.panel, { backgroundColor }]

  return (
    <Modal visible={isOpen} transparent animationType='fade' onRequestClose={onClose}>
      <View style={styles.overlay}>
        {closeOnBackdropClick && (
          <Pressable onPress={onClose} accessible={false} style={styles.backdrop} />
        )}
        <View style={panelStyle}>
          <Pressable
            onPress={onClose}
            style={styles.close}
            accessibilityRole='button'
            accessibilityLabel='Close'
          >
            <Text style={styles.closeIcon} allowFontScaling={false}>
              ×
            </Text>
          </Pressable>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps={keyboardShouldPersistTaps}
          >
            {children}
          </ScrollView>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    backgroundColor: MyPopup_overlayColor
  },
  backdrop: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 },
  panel: { width: '100%', maxHeight: '85%', borderRadius: 8 },
  close: {
    alignSelf: 'flex-end',
    width: MyPopup_closeButtonSize,
    height: MyPopup_closeButtonSize,
    alignItems: 'center',
    justifyContent: 'center'
  },
  closeIcon: { fontSize: 28, lineHeight: 32, color: '#6b7280' },
  scroll: { flexGrow: 0, flexShrink: 1 },
  content: { paddingHorizontal: 16, paddingBottom: 16 }
})

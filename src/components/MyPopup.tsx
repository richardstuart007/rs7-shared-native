//==============================================================================================
//  1) DESCRIPTION
//    MyPopup — a panel over the whole screen, with a close button. Its content scrolls.
//
//    Parameters:
//      isOpen          — whether the popup shows at all
//      onClose         — called by the close button and by the phone's own back button
//      children        — the panel's content
//      backgroundColor — the panel's colour; defaults to MyPopup_dftBackgroundColor
//      overlayColor    — over the screen behind the panel
//      closeButtonColor — the ×
//      maxHeight, maxWidth — the most of the screen the panel takes, e.g. '85%', or a number
//      borderRadius    — the panel's corners
//      contentPadding  — space at the sides of the content and below it
//                        These six default to the MyPopup_ constant of the same name
//      closeOnBackdropClick — whether a tap outside the panel calls onClose too; defaults to false
//      keyboardShouldPersistTaps — optional, passed to the ScrollView: see MyScreenScroll
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyPopup
//    2026-12-31 — optional closeOnBackdropClick and keyboardShouldPersistTaps
//    2027-01-02 — optional overlayColor, closeButtonColor, maxHeight, maxWidth, borderRadius and
//                 contentPadding
//==============================================================================================

import type { ReactNode } from 'react'
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type DimensionValue,
  type ScrollViewProps
} from 'react-native'

import {
  MyPopup_borderRadius,
  MyPopup_closeButtonColor,
  MyPopup_closeButtonSize,
  MyPopup_contentPadding,
  MyPopup_dftBackgroundColor,
  MyPopup_maxHeight,
  MyPopup_maxWidth,
  MyPopup_overlayColor
} from '../constants'

type Props = {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  backgroundColor?: string
  overlayColor?: string
  closeButtonColor?: string
  maxHeight?: DimensionValue
  maxWidth?: DimensionValue
  borderRadius?: number
  contentPadding?: number
  closeOnBackdropClick?: boolean
  keyboardShouldPersistTaps?: ScrollViewProps['keyboardShouldPersistTaps']
}

export default function MyPopup(props: Props) {
  const {
    isOpen,
    onClose,
    children,
    backgroundColor = MyPopup_dftBackgroundColor,
    overlayColor = MyPopup_overlayColor,
    closeButtonColor = MyPopup_closeButtonColor,
    maxHeight = MyPopup_maxHeight,
    maxWidth = MyPopup_maxWidth,
    borderRadius = MyPopup_borderRadius,
    contentPadding = MyPopup_contentPadding,
    closeOnBackdropClick = false,
    keyboardShouldPersistTaps
  } = props
  const overlayStyle = [styles.overlay, { backgroundColor: overlayColor }]
  const panelStyle = [styles.panel, { backgroundColor, maxHeight, maxWidth, borderRadius }]
  const closeIconStyle = [styles.closeIcon, { color: closeButtonColor }]
  const contentStyle = { paddingHorizontal: contentPadding, paddingBottom: contentPadding }

  return (
    <Modal visible={isOpen} transparent animationType='fade' onRequestClose={onClose}>
      <View style={overlayStyle}>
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
            <Text style={closeIconStyle} allowFontScaling={false}>
              ×
            </Text>
          </Pressable>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={contentStyle}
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
    paddingHorizontal: 12
  },
  backdrop: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0 },
  panel: { width: '100%' },
  close: {
    alignSelf: 'flex-end',
    width: MyPopup_closeButtonSize,
    height: MyPopup_closeButtonSize,
    alignItems: 'center',
    justifyContent: 'center'
  },
  closeIcon: { fontSize: 28, lineHeight: 32 },
  scroll: { flexGrow: 0, flexShrink: 1 }
})

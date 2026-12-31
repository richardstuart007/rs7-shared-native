//==============================================================================================
//  1) DESCRIPTION
//    MyScreenScroll — the scrolling page a screen is built on: padding around the content, a gap
//    between items, and extra space at the bottom for the phone's own navigation bar (e.g.
//    Samsung's back / home / recent buttons), so the last item can always be scrolled clear of
//    it and tapped.
//
//    Parameters:
//      children — the screen's content
//      gap      — space between items; defaults to MyScreenScroll_dftGap
//      ref      — optional, for screens that scroll themselves
//      keyboardShouldPersistTaps — optional, passed to the ScrollView. Left out, the first tap with
//                 the keyboard open only closes it; 'handled' lets that tap work a button
//
//  2) NOTES
//    Android draws apps edge to edge, under the navigation bar. The bar's height comes from
//    react-native-safe-area-context (installed with Expo Router, whose root already provides
//    it) and is added to the bottom padding.
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from the native apps' own copies
//    2026-12-30 — renamed from ScreenScroll: shared components start with My
//    2026-12-31 — optional keyboardShouldPersistTaps
//==============================================================================================

import type { ReactNode, Ref } from 'react'
import { ScrollView, type ScrollViewInstance, type ScrollViewProps } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { MyScreenScroll_dftGap, MyScreenScroll_padding } from '../constants'

type Props = {
  children: ReactNode
  gap?: number
  ref?: Ref<ScrollViewInstance>
  keyboardShouldPersistTaps?: ScrollViewProps['keyboardShouldPersistTaps']
}

export default function MyScreenScroll(props: Props) {
  const { children, gap = MyScreenScroll_dftGap, ref, keyboardShouldPersistTaps } = props
  const insets = useSafeAreaInsets()

  const contentStyle = {
    padding: MyScreenScroll_padding,
    gap,
    paddingBottom: MyScreenScroll_padding + insets.bottom
  }

  return (
    <ScrollView
      ref={ref}
      contentContainerStyle={contentStyle}
      keyboardShouldPersistTaps={keyboardShouldPersistTaps}
    >
      {children}
    </ScrollView>
  )
}

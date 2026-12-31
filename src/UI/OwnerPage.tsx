//==============================================================================================
//  1) DESCRIPTION
//    OwnerPage — the owner page: a tab bar with the active tab's content below, on a scrolling
//    page. The app gives it a route (e.g. app/owner.tsx) and its tabs.
//
//    Parameters:
//      tabs  — the tabs, each with a label and its content
//      fonts — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    Nothing here stops a user opening the page: the app simply shows no link to it, and opens it
//    from MyAppBar's onTitleLongPress.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's OwnerPage, without persistKey
//    2026-12-31 — buttons and rows work on the first tap while the keyboard is open
//==============================================================================================

import { useState, type ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'

import { MyTab } from '../components/MyTab'
import MyScreenScroll from '../components/MyScreenScroll'
import { App_dftFonts, type AppFonts } from '../constants'

type TabConfig = { label: string; content: ReactNode }

type Props = {
  tabs: TabConfig[]
  fonts?: AppFonts
}

export default function OwnerPage({ tabs, fonts = App_dftFonts }: Props) {
  const [activeTab, setActiveTab] = useState(tabs[0].label)

  const tabItems = tabs.map(({ label }) => ({ label, isActive: label === activeTab }))
  const activeContent = tabs.find(({ label }) => label === activeTab)?.content

  return (
    <MyScreenScroll keyboardShouldPersistTaps='handled'>
      <View style={styles.tabBar}>
        {tabItems.map(({ label, isActive }) => (
          <MyTab key={label} active={isActive} onPress={() => setActiveTab(label)} fonts={fonts}>
            {label}
          </MyTab>
        ))}
      </View>
      {activeContent}
    </MyScreenScroll>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb'
  }
})

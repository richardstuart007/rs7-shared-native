//==============================================================================================
//  1) DESCRIPTION
//    OwnerPage — the owner page: a tab bar with the active tab's content below, on a scrolling
//    page. The app gives it a route (e.g. app/owner.tsx) and its tabs.
//
//    Parameters:
//      tabs  — the tabs, each with a label and its content
//      activeColor       — the selected tab; defaults to OwnerPage_activeColor
//      tabBarBorderColor — the line under the tabs; defaults to OwnerPage_tabBarBorderColor
//      fonts — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    Nothing here stops a user opening the page: the app simply shows no link to it, and opens it
//    from MyAppBar's onTitleLongPress.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's OwnerPage, without persistKey
//    2026-12-31 — buttons and rows work on the first tap while the keyboard is open
//    2027-01-02 — optional activeColor and tabBarBorderColor
//==============================================================================================

import { useState, type ReactNode } from 'react'
import { StyleSheet, View } from 'react-native'

import { MyTab } from '../components/MyTab'
import MyScreenScroll from '../components/MyScreenScroll'
import {
  App_dftFonts,
  OwnerPage_activeColor,
  OwnerPage_tabBarBorderColor,
  type AppFonts
} from '../constants'

type TabConfig = { label: string; content: ReactNode }

type Props = {
  tabs: TabConfig[]
  activeColor?: string
  tabBarBorderColor?: string
  fonts?: AppFonts
}

export default function OwnerPage(props: Props) {
  const {
    tabs,
    activeColor = OwnerPage_activeColor,
    tabBarBorderColor = OwnerPage_tabBarBorderColor,
    fonts = App_dftFonts
  } = props
  const [activeTab, setActiveTab] = useState(tabs[0].label)

  const tabItems = tabs.map(({ label }) => ({ label, isActive: label === activeTab }))
  const activeContent = tabs.find(({ label }) => label === activeTab)?.content
  const tabBarStyle = [styles.tabBar, { borderBottomColor: tabBarBorderColor }]

  return (
    <MyScreenScroll keyboardShouldPersistTaps='handled'>
      <View style={tabBarStyle}>
        {tabItems.map(({ label, isActive }) => (
          <MyTab
            key={label}
            active={isActive}
            onPress={() => setActiveTab(label)}
            activeColor={activeColor}
            fonts={fonts}
          >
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
    borderBottomWidth: 1
  }
})

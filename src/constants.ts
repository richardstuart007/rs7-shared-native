//==============================================================================================
//  1) DESCRIPTION
//    The package's single constants file — every tunable value. An app overrides a default by
//    passing its own constant in through the component's prop.
//
//    Names:
//      <Component>_<propName>   — the default of that prop, e.g. MyPopup_overlayColor is the default
//                                 of MyPopup's overlayColor. Only those that need explaining are
//                                 described below
//      <Component>_<what it is> — any other constant of one component
//      ..._dft... / ...Dft...   — defaults of props from before this rule; they keep their names
//
//    A default that should follow another component's is set from that constant, so the value is
//    written once. The constant it is set from must come first in this file.
//
//    App_dftFonts — the font of every component, Source Sans 3: regular, bold and bold italic.
//                   The app loads it (expo-font). One family per style, so never combine them
//                   with fontWeight or fontStyle
//
//    MyAppBar_dftBackgroundColor     — dark emerald green: the top bar
//    MyAppBar_testDftBackgroundColor — dark red: the top bar in the test build, so it can't be
//                                      mistaken for the real app
//    MyAppBar_dftHeight, _height     — height of the top bar, not counting the phone's status
//                                      strip; also the size of its back arrow's tap area
//    MyAppBar_maxTextScale           — the title grows with the phone's text size only this far
//
//    MyBlueBox_dftBackgroundColor — light blue: the box
//    MyBlueBox_dftAccentColor     — blue: the box's outline and its button
//    MyBlueBox_titleLineHeight    — line height of the title; goes with its font size
//    MyBlueBox_buttonHeight       — height of the button after the title
//
//    MyListBox_dftBorderColor     — dark emerald green: the outline
//    MyListBox_dftBackgroundColor — pale green: the background
//    MyListBox_headingDftColor    — clearer dark green: the heading
//    MyListBox_padding            — space inside the outline; also how far around a collapsible
//                                   heading takes the tap
//
//    MyListRow_dftBackgroundColor — butter yellow: the row (its text is black)
//
//    MyButton_dftBackgroundColor — blue: the button
//    MyButton_minHeight          — its height, unless large text needs more
//    MyButton_dftSize            — its padding, font size and minimum height
//
//    MyColumnPicker_highlightDftColor — light blue: behind a column whose filter is set. Use it
//                                       behind the table's own filter box too, so they match
//
//    MyConfirmDialog_warningColor   — red: the line under the title
//    MyConfirmDialog_yesButtonColor — red: the "Yes" button
//
//    MyInput_dftBorderColor — blue: the outline
//    MyInput_height         — its height, unless large text needs more
//
//    MyInputNumeric_errorBorderColor — red: the outline when the number is outside min / max
//
//    MyTextarea_dftRows   — the lines it has room for to start with
//    MyTextarea_rowHeight — the height of one of them; goes with its font size
//
//    MySelect_dftBorderColor — blue: the outline of MySelect and MySelectMulti
//    MySelect_height         — height of their box, unless large text needs more
//    MySelect_rowMinHeight   — height of a choice in their popup, to tap with a finger
//
//    MyToggle_dftActiveColor — blue: the switch when on
//
//    MyLoadingMessage_dftColor — blue: the turning circle
//
//    MyHelp_dftBackgroundColor — very pale blue: the popup
//    MyHelp_color              — blue: the button and the popup's title
//    MyHelp_size               — width and height of the button
//    MyHelp_tapSize            — the area that takes the tap
//
//    MyPagination_activeColor — blue: the current page
//    MyPagination_cellSize    — width and height of a page number or arrow; the most that fits,
//                               9 across, on a small phone
//
//    MyPaginationFooter_dftBackgroundColor — pale yellow: the footer
//
//    MyPopup_dftBackgroundColor — white: the panel
//    MyPopup_overlayColor       — see-through black over the screen behind it
//    MyPopup_closeButtonSize    — tap area of the close button
//    MyPopup_maxWidth           — 100%: the panel is as wide as the screen allows
//
//    MyTab_dftActiveColor    — blue: the selected tab
//    MyTab_inactiveTextColor — grey: the text of the others
//    MyTab_minHeight         — its height, unless large text needs more
//
//    OwnerTableLogging_filterDebounceMs     — wait after the last change to a filter before
//                                             the log is read again
//    OwnerTableLogging_msgTruncateLen       — a longer message is cut in the list
//    OwnerTableLogging_rowsOptions          — the rows-per-page choices
//    OwnerTableLogging_rowsPerPage          — rows per page to start with
//    OwnerTableLogging_popupBackgroundColor — pink: the popup with the full entry
//    OwnerTableLogging_selectedRowColor     — light blue: the row whose popup is open
//    OwnerTableLogging_truncateButtonColor  — red: the Truncate Logging button
//
//    MyScreenScroll_padding — space around the screen's content
//    MyScreenScroll_dftGap  — space between items
//
//    MyUpdateBanner_dftBackgroundColor — blue: the banner
//==============================================================================================

export type AppFonts = {
  regular: string
  bold: string
  boldItalic: string
}

export const App_dftFonts: AppFonts = {
  regular: 'SourceSans3_400Regular',
  bold: 'SourceSans3_700Bold',
  boldItalic: 'SourceSans3_700Bold_Italic'
}

export type MyButtonSize = {
  paddingVertical: number
  paddingHorizontal: number
  fontSize: number
  minHeight?: number
}

//
//  MyAppBar
//
export const MyAppBar_dftBackgroundColor = '#1F4D3A'
export const MyAppBar_testDftBackgroundColor = '#8B1E1E'
export const MyAppBar_dftHeight = 44
export const MyAppBar_maxTextScale = 1.4
export const MyAppBar_height = MyAppBar_dftHeight
export const MyAppBar_titleFontSize = 18
export const MyAppBar_textColor = '#ffffff'

//
//  MyBlueBox
//
export const MyBlueBox_dftBackgroundColor = '#BFDBFE'
export const MyBlueBox_dftAccentColor = '#1d4ed8'
export const MyBlueBox_titleLineHeight = 28
export const MyBlueBox_buttonHeight = 22
export const MyBlueBox_textColor = '#000000'
export const MyBlueBox_titleFontSize = 20
export const MyBlueBox_fontSize = 14
export const MyBlueBox_buttonTextColor = '#ffffff'
export const MyBlueBox_paddingVertical = 10
export const MyBlueBox_paddingHorizontal = 14

//
//  MyListBox
//
export const MyListBox_dftBorderColor = '#1F4D3A'
export const MyListBox_dftBackgroundColor = '#E3EDE6'
export const MyListBox_headingDftColor = '#166534'
export const MyListBox_headingFontSize = 16
export const MyListBox_gap = 10
export const MyListBox_padding = 12
export const MyListBox_borderRadius = 8
export const MyListBox_borderWidth = 2

//
//  MyListRow
//
export const MyListRow_dftBackgroundColor = '#FFF4CC'
export const MyListRow_titleFontSize = 14
export const MyListRow_detailFontSize = 14
export const MyListRow_textColor = '#000000'
export const MyListRow_resultFontSize = 13
export const MyListRow_resultBackgroundColor = '#ffffff'
export const MyListRow_paddingVertical = 12
export const MyListRow_paddingHorizontal = 14

//
//  MyButton
//
export const MyButton_dftBackgroundColor = '#3b82f6'
export const MyButton_minHeight = 36
export const MyButton_dftSize: MyButtonSize = {
  paddingVertical: 0,
  paddingHorizontal: 14,
  fontSize: 14,
  minHeight: MyButton_minHeight
}
export const MyButton_textColor = '#ffffff'
export const MyButton_borderRadius = 6

//
//  MyPopup
//
export const MyPopup_dftBackgroundColor = '#ffffff'
export const MyPopup_overlayColor = 'rgba(0, 0, 0, 0.4)'
export const MyPopup_closeButtonSize = 44
export const MyPopup_closeButtonColor = '#6b7280'
export const MyPopup_maxHeight = '85%'
export const MyPopup_maxWidth = '100%'
export const MyPopup_borderRadius = 8
export const MyPopup_contentPadding = 16

//
//  MyToggle
//
export const MyToggle_dftActiveColor = '#2563eb'
export const MyToggle_inactiveColor = '#d1d5db'
export const MyToggle_thumbColor = '#ffffff'
export const MyToggle_fontSize = 14
export const MyToggle_textColor = '#000000'
export const MyToggle_gap = 12

//
//  MyColumnPicker
//
export const MyColumnPicker_highlightDftColor = '#BFDBFE'
export const MyColumnPicker_buttonColor = MyButton_dftBackgroundColor
export const MyColumnPicker_buttonSize = MyButton_dftSize
export const MyColumnPicker_popupBackgroundColor = MyPopup_dftBackgroundColor
export const MyColumnPicker_activeColor = MyToggle_dftActiveColor
export const MyColumnPicker_fontSize = MyToggle_fontSize

//
//  MyConfirmDialog
//
export const MyConfirmDialog_warningColor = '#dc2626'
export const MyConfirmDialog_yesButtonColor = '#ef4444'
export const MyConfirmDialog_noButtonColor = MyButton_dftBackgroundColor
export const MyConfirmDialog_buttonSize = MyButton_dftSize
export const MyConfirmDialog_backgroundColor = MyPopup_dftBackgroundColor
export const MyConfirmDialog_maxWidth = MyPopup_maxWidth
export const MyConfirmDialog_titleFontSize = 18
export const MyConfirmDialog_fontSize = 14
export const MyConfirmDialog_textColor = '#000000'
export const MyConfirmDialog_gap = 8
export const MyConfirmDialog_buttonsGap = 24
export const MyConfirmDialog_buttonsMarginTop = 8

//
//  MyInput
//
export const MyInput_dftBorderColor = '#3b82f6'
export const MyInput_height = 36
export const MyInput_fontSize = 14
export const MyInput_textColor = '#000000'
export const MyInput_backgroundColor = '#ffffff'
export const MyInput_paddingHorizontal = 8

//
//  MyInputNumeric
//
export const MyInputNumeric_errorBorderColor = '#ef4444'

//
//  MyTextarea
//
export const MyTextarea_dftRows = 3
export const MyTextarea_rowHeight = 20
export const MyTextarea_fontSize = MyInput_fontSize
export const MyTextarea_textColor = MyInput_textColor
export const MyTextarea_backgroundColor = MyInput_backgroundColor
export const MyTextarea_paddingHorizontal = MyInput_paddingHorizontal

//
//  MySelect, MySelectMulti
//
export const MySelect_dftBorderColor = '#3b82f6'
export const MySelect_height = 36
export const MySelect_rowMinHeight = 44
export const MySelect_fontSize = 14
export const MySelect_textColor = '#000000'
export const MySelect_backgroundColor = '#ffffff'
export const MySelect_labelFontSize = 14
export const MySelect_labelColor = '#000000'
export const MySelect_popupBackgroundColor = MyPopup_dftBackgroundColor
export const MySelectMulti_height = MySelect_height
export const MySelectMulti_fontSize = MySelect_fontSize
export const MySelectMulti_textColor = MySelect_textColor
export const MySelectMulti_backgroundColor = MySelect_backgroundColor
export const MySelectMulti_labelFontSize = MySelect_labelFontSize
export const MySelectMulti_labelColor = MySelect_labelColor
export const MySelectMulti_popupBackgroundColor = MySelect_popupBackgroundColor
export const MySelectMulti_allRowBorderColor = '#d1d5db'

//
//  MyLoadingMessage
//
export const MyLoadingMessage_dftColor = '#2563eb'
export const MyLoadingMessage_spinnerSize = 'large'
export const MyLoadingMessage_fontSize = 14
export const MyLoadingMessage_textColor = '#000000'
export const MyLoadingMessage_gap = 10
export const MyLoadingMessage_padding = 12

//
//  MyHelp
//
export const MyHelp_dftBackgroundColor = '#eff6ff'
export const MyHelp_color = '#2563eb'
export const MyHelp_size = 24
export const MyHelp_tapSize = 44
export const MyHelp_buttonFontSize = 13
export const MyHelp_titleFontSize = 16
export const MyHelp_fontSize = 14
export const MyHelp_textColor = '#000000'
export const MyHelp_gap = 10

//
//  MyPagination
//
export const MyPagination_activeColor = '#2563eb'
export const MyPagination_cellSize = 32

//
//  MyPaginationFooter
//
export const MyPaginationFooter_dftBackgroundColor = '#fef9c3'
export const MyPaginationFooter_padding = 8
export const MyPaginationFooter_gap = 8
export const MyPaginationFooter_borderRadius = 8
export const MyPaginationFooter_totalRowsFontSize = 13
export const MyPaginationFooter_totalRowsColor = '#374151'
export const MyPaginationFooter_activeColor = MyPagination_activeColor
export const MyPaginationFooter_cellSize = MyPagination_cellSize
export const MyPaginationFooter_cellFontSize = 13

//
//  MyTab
//
export const MyTab_dftActiveColor = '#2563eb'
export const MyTab_inactiveTextColor = '#4b5563'
export const MyTab_minHeight = 36
export const MyTab_fontSize = 14
export const MyTab_paddingHorizontal = 10
export const MyTab_pillActiveTextColor = '#ffffff'
export const MyTab_pillBackgroundColor = '#ffffff'
export const MyTab_pillBorderColor = '#d1d5db'

//
//  OwnerPage
//
export const OwnerPage_activeColor = MyTab_dftActiveColor
export const OwnerPage_tabBarBorderColor = '#e5e7eb'

//
//  OwnerTableLogging
//
export const OwnerTableLogging_filterDebounceMs = 2000
export const OwnerTableLogging_msgTruncateLen = 200
export const OwnerTableLogging_rowsOptions = [10, 20, 40, 100] as const
export const OwnerTableLogging_rowsPerPage = 40
export const OwnerTableLogging_popupBackgroundColor = '#fce7f3'
export const OwnerTableLogging_selectedRowColor = '#dbeafe'
export const OwnerTableLogging_truncateButtonColor = '#ef4444'

//
//  MyScreenScroll
//
export const MyScreenScroll_padding = 16
export const MyScreenScroll_dftGap = 10

//
//  MyUpdateBanner
//
export const MyUpdateBanner_dftBackgroundColor = '#1d4ed8'
export const MyUpdateBanner_textColor = '#ffffff'
export const MyUpdateBanner_fontSize = 15
export const MyUpdateBanner_paddingVertical = 12
export const MyUpdateBanner_paddingHorizontal = 14

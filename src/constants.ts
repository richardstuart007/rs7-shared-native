//==============================================================================================
//  1) DESCRIPTION
//    The package's single constants file — every tunable value, named Component_constantName.
//    The ones with "dft" in the name are defaults: an app overrides one by passing its own
//    constant in through the component's prop.
//
//    App_dftFonts — the font of every component, Source Sans 3: regular, bold and bold italic.
//                   The app loads it (expo-font). One family per style, so never combine them
//                   with fontWeight or fontStyle
//
//    AppBar_dftBackgroundColor     — dark emerald green: the top bar
//    AppBar_testDftBackgroundColor — dark red: the top bar in the test build, so it can't be
//                                    mistaken for the real app
//    AppBar_dftHeight              — height of the top bar, not counting the phone's status
//                                    strip; also the size of its back arrow's tap area
//    AppBar_maxTextScale           — the title grows with the phone's text size only this far
//
//    BlueBox_dftBackgroundColor — light blue: the box
//    BlueBox_dftAccentColor     — blue: the box's outline and its button
//    BlueBox_titleLineHeight    — line height of the title
//    BlueBox_buttonHeight       — height of the button after the title
//
//    ListBox_dftBorderColor     — dark emerald green: the outline
//    ListBox_dftBackgroundColor — pale green: the background
//    ListBox_headingDftColor    — clearer dark green: the heading
//
//    ListRow_dftBackgroundColor — butter yellow: the row (its text is black)
//
//    ScreenScroll_padding — space around the screen's content
//    ScreenScroll_dftGap  — space between items
//
//    UpdateBanner_dftBackgroundColor — blue: the banner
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

//
//  AppBar
//
export const AppBar_dftBackgroundColor = '#1F4D3A'
export const AppBar_testDftBackgroundColor = '#8B1E1E'
export const AppBar_dftHeight = 44
export const AppBar_maxTextScale = 1.4

//
//  BlueBox
//
export const BlueBox_dftBackgroundColor = '#BFDBFE'
export const BlueBox_dftAccentColor = '#1d4ed8'
export const BlueBox_titleLineHeight = 28
export const BlueBox_buttonHeight = 22

//
//  ListBox
//
export const ListBox_dftBorderColor = '#1F4D3A'
export const ListBox_dftBackgroundColor = '#E3EDE6'
export const ListBox_headingDftColor = '#166534'

//
//  ListRow
//
export const ListRow_dftBackgroundColor = '#FFF4CC'

//
//  ScreenScroll
//
export const ScreenScroll_padding = 16
export const ScreenScroll_dftGap = 10

//
//  UpdateBanner
//
export const UpdateBanner_dftBackgroundColor = '#1d4ed8'

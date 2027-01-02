//==============================================================================================
//  1) DESCRIPTION
//    MySelect — a dropdown for one choice. The box shows the current choice; a tap opens the
//    choices in a popup, and choosing one closes it.
//
//    Parameters:
//      label         — optional text above the box
//      options       — the choices: strings, or { value, label } where the two differ
//      value         — the current value; one that is not in options shows an empty box
//      onChange      — called with the value chosen
//      disabled      — fades it and ignores taps; defaults to false
//      includeBlank  — adds a blank choice at the top, with value ''; defaults to false
//      searchEnabled — shows a search box above the choices; defaults to false
//      borderColor   — the outline; defaults to MySelect_dftBorderColor
//      height        — the box's height, unless large text needs more
//      fontSize, textColor, backgroundColor — the box; the choices have the same text
//      labelFontSize, labelColor — the text above the box
//      popupBackgroundColor — the popup with the choices
//                      These seven default to the MySelect_ constant of the same name
//      fonts         — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-31 — new, from rs7-shared's MySelect; searching never changes the choice
//    2027-01-02 — optional props for its height, text, colours and popup
//==============================================================================================

import {
  MySelect_backgroundColor,
  MySelect_fontSize,
  MySelect_height,
  MySelect_labelColor,
  MySelect_labelFontSize,
  MySelect_popupBackgroundColor,
  MySelect_textColor,
  type AppFonts
} from '../constants'
import MySelectBox, {
  normalizeOption,
  type MySelectOption,
  type MySelectStyle
} from './MySelectBox'

export type { MySelectOption } from './MySelectBox'

type Props = Partial<MySelectStyle> & {
  label?: string
  options: MySelectOption[]
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  includeBlank?: boolean
  searchEnabled?: boolean
  borderColor?: string
  fonts?: AppFonts
}

const BLANK_OPTION = { value: '', label: '' }

export default function MySelect(props: Props) {
  const {
    options,
    value,
    onChange,
    includeBlank = false,
    height = MySelect_height,
    fontSize = MySelect_fontSize,
    textColor = MySelect_textColor,
    backgroundColor = MySelect_backgroundColor,
    labelFontSize = MySelect_labelFontSize,
    labelColor = MySelect_labelColor,
    popupBackgroundColor = MySelect_popupBackgroundColor,
    ...rest
  } = props

  const normalizedOptions = options.map(normalizeOption)
  const allOptions = includeBlank ? [BLANK_OPTION, ...normalizedOptions] : normalizedOptions
  const displayText = allOptions.find(option => option.value === value)?.label ?? ''

  return (
    <MySelectBox
      {...rest}
      height={height}
      fontSize={fontSize}
      textColor={textColor}
      backgroundColor={backgroundColor}
      labelFontSize={labelFontSize}
      labelColor={labelColor}
      popupBackgroundColor={popupBackgroundColor}
      displayText={displayText}
      options={allOptions}
      selected={[value]}
      onChoose={onChange}
      isMulti={false}
    />
  )
}

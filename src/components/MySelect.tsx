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
//      fonts         — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-31 — new, from rs7-shared's MySelect; searching never changes the choice
//==============================================================================================

import type { AppFonts } from '../constants'
import MySelectBox, { normalizeOption, type MySelectOption } from './MySelectBox'

export type { MySelectOption } from './MySelectBox'

type Props = {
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
  const { options, value, onChange, includeBlank = false, ...rest } = props

  const normalizedOptions = options.map(normalizeOption)
  const allOptions = includeBlank ? [BLANK_OPTION, ...normalizedOptions] : normalizedOptions
  const displayText = allOptions.find(option => option.value === value)?.label ?? ''

  return (
    <MySelectBox
      {...rest}
      displayText={displayText}
      options={allOptions}
      selected={[value]}
      onChoose={onChange}
      isMulti={false}
    />
  )
}

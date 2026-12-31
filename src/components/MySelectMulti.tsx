//==============================================================================================
//  1) DESCRIPTION
//    MySelectMulti — a dropdown for several choices. A tap opens them in a popup, which stays open
//    while choosing. Each tap is passed on at once.
//
//    Parameters:
//      label          — optional text above the box
//      options        — the choices: strings, or { value, label } where the two differ
//      selected       — the current values
//      onChange       — called with all the values now selected
//      selectAllLabel — the text of the "All" row, and of the box when there is no filter;
//                       defaults to 'All'
//      disabled       — fades it and ignores taps; defaults to false
//      searchEnabled  — shows a search box above the choices; defaults to false
//      borderColor    — the outline; defaults to MySelect_dftBorderColor
//      fonts          — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    Nothing selected and everything selected both mean "no filter": the box shows selectAllLabel
//    for both. Decide whether to filter with isSelectionFiltering, never with your own check.
//    The "All" row always means every option, also while searching. When everything is selected
//    only that row is ticked, and tapping one option leaves just that one.
//    Unlike rs7-shared, the choices stay in place when ticked (rows moving under a finger cause
//    wrong taps), and there is no minSelected or maxSelected.
//
//  3) CHANGE HISTORY
//    2026-12-31 — new, from rs7-shared's MySelectMulti
//==============================================================================================

import type { AppFonts } from '../constants'
import MySelectBox, { normalizeOption, type MySelectOption } from './MySelectBox'

type Props = {
  label?: string
  options: MySelectOption[]
  selected: string[]
  onChange: (values: string[]) => void
  selectAllLabel?: string
  disabled?: boolean
  searchEnabled?: boolean
  borderColor?: string
  fonts?: AppFonts
}

export default function MySelectMulti(props: Props) {
  const { options, selected, onChange, selectAllLabel = 'All', ...rest } = props

  const normalizedOptions = options.map(normalizeOption)
  const allSelected = selected.length > 0 && selected.length === normalizedOptions.length
  const noFilter = allSelected || selected.length === 0
  const displayText = noFilter ? selectAllLabel : `${selected.length} selected`
  const tickedValues = allSelected ? [] : selected
  const topRow = { label: selectAllLabel, isSelected: allSelected, onPress: selectAll }

  return (
    <MySelectBox
      {...rest}
      displayText={displayText}
      options={normalizedOptions}
      selected={tickedValues}
      onChoose={toggle}
      isMulti
      topRow={topRow}
    />
  )

  //----------------------------------------------------------------------------------------------
  //  selectAll — selects every option
  //----------------------------------------------------------------------------------------------
  function selectAll(): void {
    onChange(normalizedOptions.map(option => option.value))
  }

  //----------------------------------------------------------------------------------------------
  //  toggle — selects or unselects one option; when everything is selected, leaves just that one
  //  Params:  value — the value of the option tapped
  //----------------------------------------------------------------------------------------------
  function toggle(value: string): void {
    if (allSelected) {
      onChange([value])
      return
    }
    const newSelected = selected.includes(value)
      ? selected.filter(selectedValue => selectedValue !== value)
      : [...selected, value]
    onChange(newSelected)
  }
}

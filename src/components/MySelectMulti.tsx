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
//      untickFromAll  — when everything is selected, shows every option ticked, and a tap removes
//                       just that one; defaults to false
//      disabled       — fades it and ignores taps; defaults to false
//      searchEnabled  — shows a search box above the choices; defaults to false
//      borderColor    — the outline; defaults to MySelect_dftBorderColor
//      height, fontSize, textColor, backgroundColor, labelFontSize, labelColor,
//      popupBackgroundColor — as MySelect
//      allRowBorderColor — the line under the "All" row
//                       These eight default to the MySelectMulti_ constant of the same name
//      fonts          — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    Nothing selected and everything selected both mean "no filter": the box shows selectAllLabel
//    for both. Decide whether to filter with isSelectionFiltering, never with your own check.
//    The "All" row always means every option, also while searching. When everything is selected
//    only that row is ticked, and tapping one option leaves just that one, unless untickFromAll.
//    untickFromAll is for a "what to show" list, e.g. which columns are shown. Nothing selected
//    then counts as everything selected: all ticked, and a tap removes just that one. The last
//    ticked option can't be unticked: the tap does nothing and onChange is not called.
//    rs7-shared's MySelectMulti has the same prop with the same rules: keep the two in sync.
//    Unlike rs7-shared, the choices stay in place when ticked (rows moving under a finger cause
//    wrong taps), and there is no minSelected or maxSelected.
//
//  3) CHANGE HISTORY
//    2026-12-31 — new, from rs7-shared's MySelectMulti
//    2027-01-01 — new prop untickFromAll
//    2027-01-02 — optional props for its height, text, colours and popup
//==============================================================================================

import {
  MySelectMulti_allRowBorderColor,
  MySelectMulti_backgroundColor,
  MySelectMulti_fontSize,
  MySelectMulti_height,
  MySelectMulti_labelColor,
  MySelectMulti_labelFontSize,
  MySelectMulti_popupBackgroundColor,
  MySelectMulti_textColor,
  type AppFonts
} from '../constants'
import MySelectBox, {
  normalizeOption,
  type MySelectOption,
  type MySelectStyle
} from './MySelectBox'

type Props = Partial<MySelectStyle> & {
  label?: string
  options: MySelectOption[]
  selected: string[]
  onChange: (values: string[]) => void
  selectAllLabel?: string
  untickFromAll?: boolean
  disabled?: boolean
  searchEnabled?: boolean
  borderColor?: string
  allRowBorderColor?: string
  fonts?: AppFonts
}

export default function MySelectMulti(props: Props) {
  const {
    options,
    selected,
    onChange,
    selectAllLabel = 'All',
    untickFromAll = false,
    height = MySelectMulti_height,
    fontSize = MySelectMulti_fontSize,
    textColor = MySelectMulti_textColor,
    backgroundColor = MySelectMulti_backgroundColor,
    labelFontSize = MySelectMulti_labelFontSize,
    labelColor = MySelectMulti_labelColor,
    popupBackgroundColor = MySelectMulti_popupBackgroundColor,
    allRowBorderColor = MySelectMulti_allRowBorderColor,
    ...rest
  } = props

  const normalizedOptions = options.map(normalizeOption)
  const allValues = normalizedOptions.map(option => option.value)
  const allSelected = selected.length > 0 && selected.length === normalizedOptions.length
  const noFilter = allSelected || selected.length === 0
  const displayText = noFilter ? selectAllLabel : `${selected.length} selected`
  const untickingFromAll = untickFromAll && noFilter
  const isAllTicked = allSelected || untickingFromAll
  const partTicked = allSelected ? [] : selected
  const tickedValues = untickingFromAll ? allValues : partTicked
  const topRow = {
    label: selectAllLabel,
    isSelected: isAllTicked,
    borderColor: allRowBorderColor,
    onPress: selectAll
  }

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
    onChange(allValues)
  }

  //----------------------------------------------------------------------------------------------
  //  toggle — selects or unselects one option; when everything is selected, leaves just that one,
  //  or with untickFromAll removes just that one, but never the last one ticked
  //  Params:  value — the value of the option tapped
  //----------------------------------------------------------------------------------------------
  function toggle(value: string): void {
    if (allSelected && !untickFromAll) {
      onChange([value])
      return
    }
    const currentValues = untickingFromAll ? allValues : selected
    const newSelected = currentValues.includes(value)
      ? currentValues.filter(currentValue => currentValue !== value)
      : [...currentValues, value]
    if (untickFromAll && newSelected.length === 0) return
    onChange(newSelected)
  }
}

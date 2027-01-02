//==============================================================================================
//  1) DESCRIPTION
//    MyColumnPicker — a "Columns" button that opens a popup with an on/off switch for each column of
//    a table, and "Show all". Each tap is passed on at once.
//
//    Parameters:
//      columns        — the table's columns, in its own order, each { key, label, isFiltering }.
//                       isFiltering is optional: true when that column's filter is set
//      hiddenKeys     — the keys of the columns now hidden
//      onChange       — called with the keys of all the columns to hide
//      highlightColor — behind a column whose filter is set; defaults to
//                       MyColumnPicker_highlightDftColor
//      buttonColor, buttonSize — the "Columns" and "Show all" buttons
//      popupBackgroundColor — the popup
//      activeColor    — a switch when on
//      fontSize       — the column names
//                       These five default to the MyColumnPicker_ constant of the same name
//      fonts          — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    It holds no choice of its own: useHiddenColumns keeps and saves it. Put the button outside the
//    table, so it is still there when every column is hidden.
//    A hidden key that matches no column is not counted. It is kept when a switch is tapped, so a
//    column that comes back is still hidden, and removed by "Show all".
//    rs7-shared's MyColumnPicker has the same button text and rules: keep the two in sync.
//
//  3) CHANGE HISTORY
//    2027-01-01 — new
//    2027-01-02 — optional buttonColor, buttonSize, popupBackgroundColor, activeColor, fontSize
//==============================================================================================

import { useState } from 'react'
import { StyleSheet, View } from 'react-native'

import {
  App_dftFonts,
  MyColumnPicker_activeColor,
  MyColumnPicker_buttonColor,
  MyColumnPicker_buttonSize,
  MyColumnPicker_fontSize,
  MyColumnPicker_highlightDftColor,
  MyColumnPicker_popupBackgroundColor,
  MySelect_rowMinHeight,
  type AppFonts,
  type MyButtonSize
} from '../constants'
import { MyButton } from './MyButton'
import MyPopup from './MyPopup'
import { MyToggle } from './MyToggle'

export type ColumnPickerItem = {
  key: string
  label: string
  isFiltering?: boolean
}

type Props = {
  columns: ColumnPickerItem[]
  hiddenKeys: string[]
  onChange: (hiddenKeys: string[]) => void
  highlightColor?: string
  buttonColor?: string
  buttonSize?: MyButtonSize
  popupBackgroundColor?: string
  activeColor?: string
  fontSize?: number
  fonts?: AppFonts
}

export default function MyColumnPicker(props: Props) {
  const {
    columns,
    hiddenKeys,
    onChange,
    highlightColor = MyColumnPicker_highlightDftColor,
    buttonColor = MyColumnPicker_buttonColor,
    buttonSize = MyColumnPicker_buttonSize,
    popupBackgroundColor = MyColumnPicker_popupBackgroundColor,
    activeColor = MyColumnPicker_activeColor,
    fontSize = MyColumnPicker_fontSize,
    fonts = App_dftFonts
  } = props

  const [isOpen, setIsOpen] = useState(false)

  const buttonText = getButtonText(columns, hiddenKeys)
  const nothingHidden = hiddenKeys.length === 0

  return (
    <>
      <MyButton
        onPress={() => setIsOpen(true)}
        backgroundColor={buttonColor}
        size={buttonSize}
        fonts={fonts}
      >
        {buttonText}
      </MyButton>
      <MyPopup
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        backgroundColor={popupBackgroundColor}
      >
        <View style={styles.showAll}>
          <MyButton
            onPress={() => onChange([])}
            disabled={nothingHidden}
            backgroundColor={buttonColor}
            size={buttonSize}
            fonts={fonts}
          >
            Show all
          </MyButton>
        </View>
        {columns.map(column => (
          <ColumnRow
            key={column.key}
            column={column}
            isShown={!hiddenKeys.includes(column.key)}
            onChange={isShown => changeColumn(column.key, isShown)}
            highlightColor={highlightColor}
            activeColor={activeColor}
            fontSize={fontSize}
            fonts={fonts}
          />
        ))}
      </MyPopup>
    </>
  )

  //----------------------------------------------------------------------------------------------
  //  changeColumn — shows or hides one column
  //  Params:  key     — the column's key
  //           isShown — true to show it
  //----------------------------------------------------------------------------------------------
  function changeColumn(key: string, isShown: boolean): void {
    const otherKeys = hiddenKeys.filter(hiddenKey => hiddenKey !== key)
    const newHiddenKeys = isShown ? otherKeys : [...otherKeys, key]
    onChange(newHiddenKeys)
  }
}

//----------------------------------------------------------------------------------
//  getButtonText — the button's text: how many hidden columns have a filter set, or else how many
//  are hidden
//  Params:  columns    — the table's columns
//           hiddenKeys — the keys of the hidden ones
//  Returns: e.g. "Columns", "Columns · 3 hidden" or "Columns · 1 hidden filter on"
//----------------------------------------------------------------------------------
function getButtonText(columns: ColumnPickerItem[], hiddenKeys: string[]): string {
  const hiddenColumns = columns.filter(column => hiddenKeys.includes(column.key))
  const hiddenCount = hiddenColumns.length
  const filterCount = hiddenColumns.filter(column => column.isFiltering).length
  const filterWord = filterCount === 1 ? 'filter' : 'filters'

  if (filterCount > 0) return `Columns · ${filterCount} hidden ${filterWord} on`
  if (hiddenCount > 0) return `Columns · ${hiddenCount} hidden`
  return 'Columns'
}

//----------------------------------------------------------------------------------
//  ColumnRow — one column in the popup: its name and its switch
//  Params:  column         — the column
//           isShown        — whether the switch is on
//           onChange       — called with the switch's new value
//           highlightColor — behind the row when the column's filter is set
//           activeColor    — the switch when on
//           fontSize       — the name
//           fonts          — the font names
//----------------------------------------------------------------------------------
function ColumnRow(props: {
  column: ColumnPickerItem
  isShown: boolean
  onChange: (isShown: boolean) => void
  highlightColor: string
  activeColor: string
  fontSize: number
  fonts: AppFonts
}) {
  const { column, isShown, onChange, highlightColor, activeColor, fontSize, fonts } = props
  const { label, isFiltering = false } = column

  const shownLabel = isFiltering ? `${label} · filter on` : label
  const rowStyle = [styles.row, isFiltering && { backgroundColor: highlightColor }]

  return (
    <View style={rowStyle}>
      <MyToggle
        value={isShown}
        onChange={onChange}
        label={shownLabel}
        activeColor={activeColor}
        fontSize={fontSize}
        fonts={fonts}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  showAll: { alignItems: 'flex-start', paddingBottom: 8 },
  row: {
    minHeight: MySelect_rowMinHeight,
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderRadius: 6
  }
})

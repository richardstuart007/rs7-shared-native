//==============================================================================================
//  1) DESCRIPTION
//    MyPaginationFooter — the controls under a paged list: rows per page and the row count on
//    one line, the page numbers below
//
//    Parameters:
//      totalPages          — total page count
//      statecurrentPage    — the current page, from 1
//      setStateCurrentPage — called with the page chosen
//      rowsPerPage         — the current rows per page
//      setRowsPerPage      — called with the rows per page chosen
//      rowsOptions         — the rows-per-page choices
//      totalRows           — the row count shown
//      backgroundColor     — its colour; defaults to MyPaginationFooter_dftBackgroundColor
//      padding, gap, borderRadius — space inside it, between its two lines, and its corners
//      totalRowsFontSize, totalRowsColor — the row count
//      activeColor         — the current page and the current rows per page
//      cellSize            — width and height of a page number or arrow. Over the default, 9 of
//                            them no longer fit across a small phone
//      cellFontSize        — the text of a page number or arrow
//                            These eight default to the MyPaginationFooter_ constant of the same
//                            name
//      fonts               — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyPaginationFooter
//    2027-01-02 — optional props for its spacing, row count, page cells and active colour
//==============================================================================================

import { StyleSheet, Text, View } from 'react-native'

import {
  App_dftFonts,
  MyPaginationFooter_activeColor,
  MyPaginationFooter_borderRadius,
  MyPaginationFooter_cellFontSize,
  MyPaginationFooter_cellSize,
  MyPaginationFooter_dftBackgroundColor,
  MyPaginationFooter_gap,
  MyPaginationFooter_padding,
  MyPaginationFooter_totalRowsColor,
  MyPaginationFooter_totalRowsFontSize,
  type AppFonts
} from '../constants'
import MyPagination from './MyPagination'
import MySelectRows from './MySelectRows'

type Props = {
  totalPages: number
  statecurrentPage: number
  setStateCurrentPage: (value: number) => void
  rowsPerPage: number
  setRowsPerPage: (value: number) => void
  rowsOptions: readonly number[]
  totalRows: number
  backgroundColor?: string
  padding?: number
  gap?: number
  borderRadius?: number
  totalRowsFontSize?: number
  totalRowsColor?: string
  activeColor?: string
  cellSize?: number
  cellFontSize?: number
  fonts?: AppFonts
}

export default function MyPaginationFooter(props: Props) {
  const {
    totalPages,
    statecurrentPage,
    setStateCurrentPage,
    rowsPerPage,
    setRowsPerPage,
    rowsOptions,
    totalRows,
    backgroundColor = MyPaginationFooter_dftBackgroundColor,
    padding = MyPaginationFooter_padding,
    gap = MyPaginationFooter_gap,
    borderRadius = MyPaginationFooter_borderRadius,
    totalRowsFontSize = MyPaginationFooter_totalRowsFontSize,
    totalRowsColor = MyPaginationFooter_totalRowsColor,
    activeColor = MyPaginationFooter_activeColor,
    cellSize = MyPaginationFooter_cellSize,
    cellFontSize = MyPaginationFooter_cellFontSize,
    fonts = App_dftFonts
  } = props

  const footerStyle = { backgroundColor, padding, gap, borderRadius }
  const totalRowsStyle = {
    fontFamily: fonts.regular,
    fontSize: totalRowsFontSize,
    color: totalRowsColor
  }
  const totalRowsText = `${totalRows} rows`

  return (
    <View style={footerStyle}>
      <View style={styles.topLine}>
        <MySelectRows
          value={rowsPerPage}
          onChange={setRowsPerPage}
          options={rowsOptions}
          activeColor={activeColor}
          fonts={fonts}
        />
        <Text style={totalRowsStyle}>{totalRowsText}</Text>
      </View>
      <MyPagination
        totalPages={totalPages}
        statecurrentPage={statecurrentPage}
        setStateCurrentPage={setStateCurrentPage}
        activeColor={activeColor}
        cellSize={cellSize}
        cellFontSize={cellFontSize}
        fonts={fonts}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }
})

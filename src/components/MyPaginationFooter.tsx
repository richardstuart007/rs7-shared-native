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
//      fonts               — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyPaginationFooter
//==============================================================================================

import { StyleSheet, Text, View } from 'react-native'

import { App_dftFonts, MyPaginationFooter_dftBackgroundColor, type AppFonts } from '../constants'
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
    fonts = App_dftFonts
  } = props

  const footerStyle = [styles.footer, { backgroundColor }]
  const totalRowsStyle = [styles.totalRows, { fontFamily: fonts.regular }]
  const totalRowsText = `${totalRows} rows`

  return (
    <View style={footerStyle}>
      <View style={styles.topLine}>
        <MySelectRows
          value={rowsPerPage}
          onChange={setRowsPerPage}
          options={rowsOptions}
          fonts={fonts}
        />
        <Text style={totalRowsStyle}>{totalRowsText}</Text>
      </View>
      <MyPagination
        totalPages={totalPages}
        statecurrentPage={statecurrentPage}
        setStateCurrentPage={setStateCurrentPage}
        fonts={fonts}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  footer: { borderRadius: 8, padding: 8, gap: 8 },
  topLine: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  totalRows: { fontSize: 13, color: '#374151' }
})

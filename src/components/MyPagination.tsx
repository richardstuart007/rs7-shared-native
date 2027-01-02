//==============================================================================================
//  1) DESCRIPTION
//    MyPagination — page numbers with an arrow at each end
//
//    Parameters:
//      totalPages          — total page count
//      statecurrentPage    — the current page, from 1
//      setStateCurrentPage — called with the page chosen
//      activeColor         — the current page; MyPaginationFooter gives this and the next two
//      cellSize            — width and height of a page number or arrow
//      cellFontSize        — its text
//      fonts               — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyPagination
//    2027-01-02 — the current page's colour and the cell sizes come from MyPaginationFooter
//==============================================================================================

import { Pressable, StyleSheet, Text, View } from 'react-native'

import { App_dftFonts, type AppFonts } from '../constants'

type Props = {
  totalPages: number
  statecurrentPage: number
  setStateCurrentPage: (value: number) => void
  activeColor: string
  cellSize: number
  cellFontSize: number
  fonts?: AppFonts
}

const ELLIPSIS = '...'

export default function MyPagination(props: Props) {
  const {
    totalPages,
    statecurrentPage,
    setStateCurrentPage,
    activeColor,
    cellSize,
    cellFontSize,
    fonts = App_dftFonts
  } = props
  const cellLook = { activeColor, cellSize, cellFontSize, fonts }

  const atFirstPage = statecurrentPage <= 1
  const atLastPage = statecurrentPage >= totalPages
  const pageItems = generatePagination(statecurrentPage, totalPages).map((pageItem, index) => ({
    key: `${pageItem}-${index}`,
    label: String(pageItem),
    isActive: pageItem === statecurrentPage,
    isDisabled: pageItem === ELLIPSIS,
    page: Number(pageItem)
  }))

  return (
    <View style={styles.row}>
      <PaginationCell
        label='←'
        accessibilityLabel='Previous page'
        isDisabled={atFirstPage}
        onPress={() => setStateCurrentPage(statecurrentPage - 1)}
        {...cellLook}
      />
      {pageItems.map(({ key, label, isActive, isDisabled, page }) => (
        <PaginationCell
          key={key}
          label={label}
          accessibilityLabel={`Page ${label}`}
          isActive={isActive}
          isDisabled={isDisabled}
          onPress={() => setStateCurrentPage(page)}
          {...cellLook}
        />
      ))}
      <PaginationCell
        label='→'
        accessibilityLabel='Next page'
        isDisabled={atLastPage}
        onPress={() => setStateCurrentPage(statecurrentPage + 1)}
        {...cellLook}
      />
    </View>
  )
}

//----------------------------------------------------------------------------------
//  generatePagination — the page numbers to show, with '...' where some are left out
//
//  Params:
//    currentPage — the current page, from 1
//    totalPages  — total page count
//
//  Returns:
//    every page up to 7; above that the first, the last and those around the current one
//----------------------------------------------------------------------------------
function generatePagination(currentPage: number, totalPages: number): (number | string)[] {
  if (totalPages <= 7) {
    const allPages = Array.from({ length: totalPages }, (_, index) => index + 1)
    return allPages
  }
  if (currentPage <= 4) return [1, 2, 3, 4, 5, ELLIPSIS, totalPages]
  if (currentPage >= totalPages - 3) {
    return [1, ELLIPSIS, totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
  }
  return [1, ELLIPSIS, currentPage - 1, currentPage, currentPage + 1, ELLIPSIS, totalPages]
}

//----------------------------------------------------------------------------------
//  PaginationCell — one arrow, page number or '...'
//
//  Params:
//    label, accessibilityLabel — the text shown, and the text read out
//    isActive                  — whether this is the current page; defaults to false
//    isDisabled                — greys it and ignores taps
//    onPress                   — tap on the cell
//    activeColor, cellSize, cellFontSize, fonts — as MyPagination
//----------------------------------------------------------------------------------
function PaginationCell(props: {
  label: string
  accessibilityLabel: string
  isActive?: boolean
  isDisabled: boolean
  onPress: () => void
  activeColor: string
  cellSize: number
  cellFontSize: number
  fonts: AppFonts
}) {
  const { label, accessibilityLabel, isActive = false, isDisabled, onPress } = props
  const { activeColor, cellSize, cellFontSize, fonts } = props
  const cellStyle = [
    styles.cell,
    { width: cellSize, height: cellSize },
    isActive && { backgroundColor: activeColor }
  ]
  const textStyle = [
    styles.text,
    { fontFamily: fonts.regular, fontSize: cellFontSize },
    isActive && styles.textActive,
    isDisabled && styles.textDisabled
  ]

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole='button'
      accessibilityLabel={accessibilityLabel}
      style={cellStyle}
    >
      <Text style={textStyle} allowFontScaling={false}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center' },
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4
  },
  text: { color: '#000000' },
  textActive: { color: '#ffffff' },
  textDisabled: { color: '#9ca3af' }
})

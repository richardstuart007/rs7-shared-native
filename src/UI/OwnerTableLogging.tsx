//==============================================================================================
//  1) DESCRIPTION
//    OwnerTableLogging — the log on this phone (xlg_logging), newest first: filters, one row per
//    entry, page controls, the full entry in a popup when its row is tapped, and a button that
//    empties the log. Shown as a tab of OwnerPage.
//
//    Parameters:
//      popupBackgroundColor — the popup with the full entry
//      selectedRowColor     — the row whose popup is open
//      truncateButtonColor  — the Truncate Logging button
//              These three default to the OwnerTableLogging_ constant of the same name
//      fonts — the font names; defaults to App_dftFonts
//
//  2) NOTES
//    Its own reads are not logged: in the test build, looking at the log would add rows to it.
//    The SQL filter searches the field chosen beside it: raw, readable or params.
//    Needs the database: before db_start has run it shows an error and no rows.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's OwnerTableLogging; a list instead of a table, no DbKey
//    2026-12-31 — the filters start closed; their heading shows how many are in use
//    2027-01-02 — optional popupBackgroundColor, selectedRowColor and truncateButtonColor
//==============================================================================================

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { StyleSheet, Text, View } from 'react-native'

import MyListBox from '../components/MyListBox'
import MyListRow from '../components/MyListRow'
import { MyButton } from '../components/MyButton'
import { MyConfirmDialog, type ConfirmDialogInt } from '../components/MyConfirmDialog'
import { MyInput } from '../components/MyInput'
import { MyInputNumeric } from '../components/MyInputNumeric'
import MyPaginationFooter from '../components/MyPaginationFooter'
import MyPopup from '../components/MyPopup'
import { MyTab } from '../components/MyTab'
import {
  App_dftFonts,
  MyListRow_dftBackgroundColor,
  OwnerTableLogging_filterDebounceMs,
  OwnerTableLogging_msgTruncateLen,
  OwnerTableLogging_popupBackgroundColor,
  OwnerTableLogging_rowsOptions,
  OwnerTableLogging_rowsPerPage,
  OwnerTableLogging_selectedRowColor,
  OwnerTableLogging_truncateButtonColor,
  type AppFonts
} from '../constants'
import type { Filter, table_Logging } from '../tables/structures'
import { fetchFiltered } from '../tables/tableGeneric/table_pages/fetchFiltered'
import { fetchTotalRows } from '../tables/tableGeneric/table_pages/fetchTotalRows'
import { action_truncateLogging } from './OwnerTableLogging_actions'

type SqlView = 'raw' | 'readable' | 'params'

type Props = {
  popupBackgroundColor?: string
  selectedRowColor?: string
  truncateButtonColor?: string
  fonts?: AppFonts
}

const functionName = 'OwnerTableLogging'
const tableName = 'xlg_logging'

const SQL_VIEWS: { sqlViewOption: SqlView; label: string; column: string }[] = [
  { sqlViewOption: 'raw', label: 'Raw', column: 'lg_sql_raw' },
  { sqlViewOption: 'readable', label: 'Readable', column: 'lg_sql_readable' },
  { sqlViewOption: 'params', label: 'Params', column: 'lg_sql_params' }
]

export default function OwnerTableLogging(props: Props) {
  const {
    popupBackgroundColor = OwnerTableLogging_popupBackgroundColor,
    selectedRowColor = OwnerTableLogging_selectedRowColor,
    truncateButtonColor = OwnerTableLogging_truncateButtonColor,
    fonts = App_dftFonts
  } = props

  const [filter_msg, setFilter_msg] = useState('')
  const [filter_caller, setFilter_caller] = useState('')
  const [filter_functionname, setFilter_functionname] = useState('')
  const [filter_severity, setFilter_severity] = useState('')
  const [filter_level, setFilter_level] = useState<number | ''>('')
  const [filter_table, setFilter_table] = useState('')
  const [filter_isupdate, setFilter_isupdate] = useState('')
  const [filter_sql, setFilter_sql] = useState('')
  const [sqlView, setSqlView] = useState<SqlView>('raw')
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(OwnerTableLogging_rowsPerPage)
  const [loggingRows, setLoggingRows] = useState<table_Logging[]>([])
  const [totalPages, setTotalPages] = useState(0)
  const [totalRows, setTotalRows] = useState(0)
  const [message, setMessage] = useState('')
  const [popup, setPopup] = useState<table_Logging | null>(null)
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogInt>({
    isOpen: false,
    title: '',
    subTitle: '',
    onConfirm: handleTruncate
  })

  const filters = buildFilters()
  const filtersKey = JSON.stringify(filters)
  const prevFiltersKey = useRef(filtersKey)

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) setCurrentPage(totalPages)
  }, [currentPage, totalPages])

  //
  //  Reload when the page or a filter changes. A changed filter waits first, so it runs once
  //  when the typing stops and not at every letter
  //
  useEffect(() => {
    const filtersChanged = filtersKey !== prevFiltersKey.current
    setMessage(filtersChanged ? 'Applying filters...' : '')
    const timeout = filtersChanged ? OwnerTableLogging_filterDebounceMs : 1
    const handler = setTimeout(() => {
      prevFiltersKey.current = filtersKey
      setMessage('')
      fetchdata(currentPage)
    }, timeout)
    return () => clearTimeout(handler)
  }, [filtersKey, currentPage, rowsPerPage])

  const filtersHeading = filters.length === 0 ? 'Filters' : `Filters (${filters.length})`
  const showMessage = message !== ''
  const showNoRows = loggingRows.length === 0
  const popupOpen = popup !== null
  const messageStyle = [styles.message, { fontFamily: fonts.regular }]
  const noRowsStyle = [styles.noRows, { fontFamily: fonts.regular }]

  const listRows = loggingRows.map(row => ({
    row,
    title: [row.lg_severity, fmtDate(row.lg_datetime), row.lg_functionname, row.lg_table]
      .filter(Boolean)
      .join('  '),
    detail: truncateDisplay(row.lg_msg),
    backgroundColor:
      row.lg_lgid === popup?.lg_lgid ? selectedRowColor : MyListRow_dftBackgroundColor
  }))
  const sqlViewTabs = SQL_VIEWS.map(({ sqlViewOption, label }) => ({
    sqlViewOption,
    label,
    isActive: sqlViewOption === sqlView
  }))

  return (
    <View style={styles.page}>
      <View style={styles.actions}>
        <MyButton onPress={askTruncate} backgroundColor={truncateButtonColor} fonts={fonts}>
          Truncate Logging
        </MyButton>
      </View>

      <MyListBox heading={filtersHeading} collapsible defaultOpen={false} fonts={fonts}>
        <View style={styles.filters}>
          <FilterField label='Severity' fonts={fonts}>
            <MyInput
              value={filter_severity}
              onChangeText={text => setFilter_severity(text.toUpperCase())}
              autoCapitalize='characters'
              autoCorrect={false}
              accessibilityLabel='Severity'
              fonts={fonts}
            />
          </FilterField>
          <FilterField label='Level' fonts={fonts}>
            <MyInputNumeric
              value={filter_level}
              onChange={value => setFilter_level(value ?? '')}
              accessibilityLabel='Level'
              fonts={fonts}
            />
          </FilterField>
          <FilterField label='Function Name' fonts={fonts}>
            <MyInput
              value={filter_functionname}
              onChangeText={setFilter_functionname}
              autoCapitalize='none'
              autoCorrect={false}
              accessibilityLabel='Function Name'
              fonts={fonts}
            />
          </FilterField>
          <FilterField label='Table' fonts={fonts}>
            <MyInput
              value={filter_table}
              onChangeText={setFilter_table}
              autoCapitalize='none'
              autoCorrect={false}
              accessibilityLabel='Table'
              fonts={fonts}
            />
          </FilterField>
          <FilterField label='Caller' fonts={fonts}>
            <MyInput
              value={filter_caller}
              onChangeText={setFilter_caller}
              autoCapitalize='none'
              autoCorrect={false}
              accessibilityLabel='Caller'
              fonts={fonts}
            />
          </FilterField>
          <FilterField label='IsUpdate (Y or N)' fonts={fonts}>
            <MyInput
              value={filter_isupdate}
              onChangeText={changeFilter_isupdate}
              autoCapitalize='characters'
              autoCorrect={false}
              accessibilityLabel='IsUpdate, Y or N'
              fonts={fonts}
            />
          </FilterField>
          <FilterField label='Message' fonts={fonts}>
            <MyInput
              value={filter_msg}
              onChangeText={setFilter_msg}
              autoCapitalize='none'
              autoCorrect={false}
              accessibilityLabel='Message'
              fonts={fonts}
            />
          </FilterField>
          <FilterField label='SQL' fonts={fonts}>
            <MyInput
              value={filter_sql}
              onChangeText={setFilter_sql}
              autoCapitalize='none'
              autoCorrect={false}
              accessibilityLabel='SQL'
              fonts={fonts}
            />
          </FilterField>
          <FilterField label='SQL filter searches' fonts={fonts}>
            <View style={styles.sqlViews}>
              {sqlViewTabs.map(({ sqlViewOption, label, isActive }) => (
                <MyTab
                  key={sqlViewOption}
                  variant='pill'
                  active={isActive}
                  onPress={() => setSqlView(sqlViewOption)}
                  fonts={fonts}
                >
                  {label}
                </MyTab>
              ))}
            </View>
          </FilterField>
        </View>
      </MyListBox>

      {showMessage && <Text style={messageStyle}>{message}</Text>}

      <MyListBox heading='Logging (dates in UTC)' fonts={fonts}>
        {listRows.map(({ row, title, detail, backgroundColor }) => (
          <MyListRow
            key={row.lg_lgid}
            title={title}
            detail={detail}
            onPress={() => setPopup(row)}
            backgroundColor={backgroundColor}
            fonts={fonts}
          />
        ))}
        {showNoRows && <Text style={noRowsStyle}>No data available</Text>}
      </MyListBox>

      <MyPaginationFooter
        totalPages={totalPages}
        statecurrentPage={currentPage}
        setStateCurrentPage={setCurrentPage}
        rowsPerPage={rowsPerPage}
        setRowsPerPage={changeRowsPerPage}
        rowsOptions={OwnerTableLogging_rowsOptions}
        totalRows={totalRows}
        fonts={fonts}
      />

      <MyPopup
        isOpen={popupOpen}
        onClose={() => setPopup(null)}
        backgroundColor={popupBackgroundColor}
      >
        {popup && <LoggingDetail row={popup} fonts={fonts} />}
      </MyPopup>
      <MyConfirmDialog
        confirmDialog={confirmDialog}
        setConfirmDialog={setConfirmDialog}
        fonts={fonts}
      />
    </View>
  )

  //----------------------------------------------------------------------------------------------
  //  buildFilters — the filters that are filled in, as fetchFiltered takes them
  //  Returns: the filters; the SQL one is on the field chosen beside it
  //----------------------------------------------------------------------------------------------
  function buildFilters(): Filter[] {
    const sqlFilterColumn =
      SQL_VIEWS.find(({ sqlViewOption }) => sqlViewOption === sqlView)?.column ?? 'lg_sql_raw'
    const isupdateValue = filter_isupdate === 'Y' ? 1 : 0
    const allFilters: Filter[] = [
      { column: 'lg_msg', value: filter_msg, operator: 'LIKE' },
      { column: 'lg_caller', value: filter_caller, operator: 'LIKE' },
      { column: 'lg_functionname', value: filter_functionname, operator: 'LIKE' },
      { column: 'lg_severity', value: filter_severity, operator: '=' },
      { column: 'lg_level', value: filter_level, operator: '=' },
      { column: 'lg_table', value: filter_table, operator: 'LIKE' },
      {
        column: 'lg_isupdate',
        value: filter_isupdate === '' ? '' : isupdateValue,
        operator: '='
      },
      { column: sqlFilterColumn, value: filter_sql, operator: 'LIKE' }
    ]
    const filledFilters = allFilters.filter(({ value }) => value !== '')
    return filledFilters
  }

  //----------------------------------------------------------------------------------------------
  //  changeFilter_isupdate — takes Y or N, in either case, and ignores anything else
  //  Params:  text — the text typed
  //----------------------------------------------------------------------------------------------
  function changeFilter_isupdate(text: string): void {
    const typed = text.slice(-1).toUpperCase()
    if (['', 'Y', 'N'].includes(typed)) setFilter_isupdate(typed)
  }

  //----------------------------------------------------------------------------------------------
  //  changeRowsPerPage — sets the rows per page and goes back to page 1
  //  Params:  value — the number chosen
  //----------------------------------------------------------------------------------------------
  function changeRowsPerPage(value: number): void {
    setRowsPerPage(value)
    setCurrentPage(1)
  }

  //----------------------------------------------------------------------------------------------
  //  fetchdata — reloads one page of rows and the total row count, for the current filters
  //  Params:  page — the page to load, from 1
  //----------------------------------------------------------------------------------------------
  async function fetchdata(page: number): Promise<void> {
    const offset = (page - 1) * rowsPerPage
    const fetchResult = await fetchFiltered({
      caller: functionName,
      table: tableName,
      filters,
      orderBy: 'lg_lgid DESC',
      limit: rowsPerPage,
      offset,
      noLog: true
    })
    if (fetchResult.ok) setLoggingRows(fetchResult.data)
    else setMessage('Error fetching logging: ' + fetchResult.error)

    const totalRowsResult = await fetchTotalRows({
      caller: functionName,
      table: tableName,
      filters,
      noLog: true
    })
    if (totalRowsResult.ok) {
      setTotalRows(totalRowsResult.data)
      setTotalPages(Math.max(1, Math.ceil(totalRowsResult.data / rowsPerPage)))
    } else {
      setMessage('Error fetching logging total rows: ' + totalRowsResult.error)
    }
  }

  //----------------------------------------------------------------------------------------------
  //  askTruncate — asks for confirmation before emptying the log
  //----------------------------------------------------------------------------------------------
  function askTruncate(): void {
    setConfirmDialog({
      isOpen: true,
      title: 'Truncate logging table?',
      subTitle: 'This cannot be undone.',
      onConfirm: handleTruncate
    })
  }

  //----------------------------------------------------------------------------------------------
  //  handleTruncate — empties the log, then reloads page 1
  //----------------------------------------------------------------------------------------------
  async function handleTruncate(): Promise<void> {
    setConfirmDialog(dialog => ({ ...dialog, isOpen: false }))
    const truncateResult = await action_truncateLogging()
    if (!truncateResult.ok) {
      setMessage('Truncate failed: ' + truncateResult.error)
      return
    }
    setCurrentPage(1)
    await fetchdata(1)
  }
}

//----------------------------------------------------------------------------------
//  truncateDisplay — shortens a text to OwnerTableLogging_msgTruncateLen, ending in …
//  Params:  text — the text to shorten
//  Returns: the text, shortened if it was longer
//----------------------------------------------------------------------------------
function truncateDisplay(text: string): string {
  const result =
    text.length > OwnerTableLogging_msgTruncateLen
      ? text.slice(0, OwnerTableLogging_msgTruncateLen) + '…'
      : text
  return result
}

//----------------------------------------------------------------------------------
//  fmtDate — formats a log date as 'YYYY-MM-DD HH:mm'
//  Params:  lg_datetime — ISO text, in UTC
//  Returns: the text to show
//----------------------------------------------------------------------------------
function fmtDate(lg_datetime: string): string {
  const result = lg_datetime.slice(0, 16).replace('T', ' ')
  return result
}

//----------------------------------------------------------------------------------
//  FilterField — one filter: a small label with its input below
//
//  Params:
//    label    — the text above
//    children — the input
//    fonts    — the font names
//----------------------------------------------------------------------------------
function FilterField(props: { label: string; children: ReactNode; fonts: AppFonts }) {
  const { label, children, fonts } = props
  const labelStyle = [styles.label, { fontFamily: fonts.regular }]

  return (
    <View style={styles.filterField}>
      <Text style={labelStyle}>{label}</Text>
      {children}
    </View>
  )
}

//----------------------------------------------------------------------------------
//  LoggingDetail — every field of one log entry
//
//  Params:
//    row   — the log entry
//    fonts — the font names
//----------------------------------------------------------------------------------
function LoggingDetail({ row, fonts }: { row: table_Logging; fonts: AppFonts }) {
  const isupdateText = row.lg_isupdate ? 'Y' : 'N'
  const sqlParamsText = row.lg_sql_params
    ? JSON.stringify(JSON.parse(row.lg_sql_params), null, 2)
    : ''
  const headingStyle = [styles.detailHeading, { fontFamily: fonts.bold }]
  const labelStyle = [styles.label, { fontFamily: fonts.bold }]
  const valueStyle = [styles.detailValue, { fontFamily: fonts.regular }]

  const fields = [
    { label: 'ID', value: String(row.lg_lgid) },
    { label: 'Level', value: String(row.lg_level) },
    { label: 'Severity', value: row.lg_severity },
    { label: 'Table', value: row.lg_table },
    { label: 'IsUpdate', value: isupdateText },
    { label: 'Caller', value: row.lg_caller },
    { label: 'Date (UTC)', value: fmtDate(row.lg_datetime) },
    { label: 'Function Name', value: row.lg_functionname },
    { label: 'Message', value: row.lg_msg },
    { label: 'SQL (raw)', value: row.lg_sql_raw },
    { label: 'SQL Params', value: sqlParamsText },
    { label: 'SQL (readable)', value: row.lg_sql_readable }
  ].filter(({ value }) => Boolean(value))

  return (
    <View style={styles.detail}>
      <Text style={headingStyle}>Log Entry Detail</Text>
      {fields.map(({ label, value }) => (
        <View key={label}>
          <Text style={labelStyle}>{label}</Text>
          <Text style={valueStyle} selectable>
            {value}
          </Text>
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  page: { gap: 10 },
  actions: { flexDirection: 'row' },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  filterField: { flexGrow: 1, flexBasis: '45%', gap: 2 },
  label: { fontSize: 12, color: '#6b7280' },
  sqlViews: { flexDirection: 'row', gap: 6 },
  message: { fontSize: 14, color: '#dc2626' },
  noRows: { fontSize: 14, color: '#000000' },
  detail: { gap: 8 },
  detailHeading: { fontSize: 16, color: '#374151' },
  detailValue: { fontSize: 14, color: '#000000' }
})

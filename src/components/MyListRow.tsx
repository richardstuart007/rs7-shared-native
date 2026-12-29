//==============================================================================================
//  1) DESCRIPTION
//    MyListRow — one row of a list: a butter-yellow card with a name on one line and a detail line
//    below it, optionally ending in a result badge at the right. The row is tappable when given
//    onPress. Shown inside a MyListBox.
//
//    Parameters:
//      title           — the name; kept to one line, ending in "…" when it doesn't fit
//      detail          — the line below, e.g. '5 quizzes · 25 questions'
//      result          — optional badge at the right-hand end of the detail line, e.g.
//                        { text: 'Win', color } — white with the text in that colour
//      onPress         — optional tap on the row; without it the row is not tappable, and looks
//                        the same
//      backgroundColor — the row's colour; defaults to MyListRow_dftBackgroundColor
//      fonts           — the font names; defaults to App_dftFonts
//
//  3) CHANGE HISTORY
//    2026-12-29 — new, from the native apps' own copies; the colour and fonts are props
//    2026-12-30 — onPress is optional; a row without it is not tappable
//    2026-12-30 — renamed from ListRow: shared components start with My
//==============================================================================================

import { Pressable, StyleSheet, Text, View } from 'react-native'

import { App_dftFonts, MyListRow_dftBackgroundColor, type AppFonts } from '../constants'

export type MyListRowResult = {
  text: string
  color: string
}

type Props = {
  title: string
  detail: string
  result?: MyListRowResult
  onPress?: () => void
  backgroundColor?: string
  fonts?: AppFonts
}

export default function MyListRow(props: Props) {
  const {
    title,
    detail,
    result,
    onPress,
    backgroundColor = MyListRow_dftBackgroundColor,
    fonts = App_dftFonts
  } = props

  const isTappable = onPress !== undefined
  const isDisabled = !isTappable
  const rowRole = isTappable ? 'button' : undefined

  const showResult = result !== undefined
  const resultText = result?.text ?? ''
  const resultColor = result?.color ?? '#000000'

  const rowStyle = [styles.row, { backgroundColor }]
  const nameStyle = [styles.name, { fontFamily: fonts.boldItalic }]
  const statusStyle = [styles.status, { fontFamily: fonts.regular }]
  const resultTextStyle = [styles.resultText, { fontFamily: fonts.bold, color: resultColor }]

  return (
    <Pressable onPress={onPress} disabled={isDisabled} accessibilityRole={rowRole} style={rowStyle}>
      <View style={styles.textBlock}>
        <Text style={nameStyle} numberOfLines={1} ellipsizeMode='tail'>
          {title}
        </Text>
        <View style={styles.detailRow}>
          <Text style={statusStyle}>{detail}</Text>
          {showResult && (
            <View style={styles.resultBadge}>
              <Text style={resultTextStyle}>{resultText}</Text>
            </View>
          )}
        </View>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 12
  },
  textBlock: { flex: 1, gap: 4 },
  name: { color: '#000000', fontSize: 14 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  resultBadge: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 1
  },
  resultText: { fontSize: 13 },
  status: { color: '#000000', fontSize: 14, flex: 1 }
})

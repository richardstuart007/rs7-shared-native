//==============================================================================================
//  1) DESCRIPTION
//    MyInputNumeric — input for a number, 0 or more, with the phone's number keyboard
//
//    Parameters:
//      value       — the number, or '' when the field is empty
//      onChange    — called with the number, or null when the field is emptied
//      decimals    — the most digits after the decimal point; also how many are shown when not
//                    typing (47 becomes 47.00). Defaults to 0: whole numbers only
//      min, max    — optional limits: outside them the outline is red, but the number is still
//                    passed on
//      borderColor — the outline; defaults to MyInput's
//      errorBorderColor — the outline when the number is outside min or max; defaults to
//                    MyInputNumeric_errorBorderColor
//      fonts       — the font names; defaults to App_dftFonts
//      ...rest     — all other MyInput props
//
//  2) NOTES
//    Everything but digits, and one decimal point if decimals are allowed, is removed, so a
//    pasted '1,200' becomes 1200.
//    rs7-shared's clampOnBlur is left out on purpose: with keyboardShouldPersistTaps='handled' a
//    button works without the field losing focus, so it would run before the correction. The app
//    checks min and max itself when saving.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyInputNumeric: whole numbers only, no min or max
//    2026-12-31 — optional decimals, min and max
//    2027-01-02 — optional errorBorderColor; MyInput's new props work here too
//==============================================================================================

import { useState, type ComponentProps } from 'react'

import { MyInputNumeric_errorBorderColor } from '../constants'
import { MyInput } from './MyInput'

type MyInputProps = ComponentProps<typeof MyInput>

type Props = Omit<MyInputProps, 'value' | 'onChange' | 'onChangeText'> & {
  value: number | ''
  onChange: (value: number | null) => void
  decimals?: number
  min?: number
  max?: number
  errorBorderColor?: string
}

export function MyInputNumeric(props: Props) {
  const {
    value,
    onChange,
    decimals = 0,
    min,
    max,
    borderColor,
    errorBorderColor = MyInputNumeric_errorBorderColor,
    onBlur,
    ...rest
  } = props
  const [typedText, setTypedText] = useState<string | null>(null)

  const allowsDecimals = decimals > 0
  //
  //  While typing a decimal, show the text as typed: '4.' and '4.50' can't be kept in a number.
  //  Only while it still means the current value, so a change made by the app shows at once
  //
  const showTyped = typedText !== null && (parseText(typedText) ?? '') === value
  const displayValue = showTyped ? typedText : formatValue(value, decimals)

  const isTooLow = value !== '' && min !== undefined && value < min
  const isTooHigh = value !== '' && max !== undefined && value > max
  const isOutOfRange = isTooLow || isTooHigh
  const shownBorderColor = isOutOfRange ? errorBorderColor : borderColor
  const keyboardType = allowsDecimals ? 'decimal-pad' : 'number-pad'

  return (
    <MyInput
      {...rest}
      value={displayValue}
      onChangeText={handleChangeText}
      onBlur={handleBlur}
      borderColor={shownBorderColor}
      keyboardType={keyboardType}
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleChangeText — cleans the text and passes on the number; ignores a decimal too many
  //  Params:  text — the text typed or pasted
  //----------------------------------------------------------------------------------------------
  function handleChangeText(text: string): void {
    const cleanedText = cleanText(text, allowsDecimals)
    const decimalPart = cleanedText.split('.')[1] ?? ''
    if (decimalPart.length > decimals) return
    if (allowsDecimals) setTypedText(cleanedText)
    onChange(parseText(cleanedText))
  }

  //----------------------------------------------------------------------------------------------
  //  handleBlur — goes back to showing the number itself, then calls the caller's own onBlur
  //  Params:  event — the blur event
  //----------------------------------------------------------------------------------------------
  function handleBlur(event: Parameters<NonNullable<MyInputProps['onBlur']>>[0]): void {
    setTypedText(null)
    onBlur?.(event)
  }
}

//----------------------------------------------------------------------------------
//  cleanText — keeps the digits, and the first decimal point if decimals are allowed
//  Params:  text — the text typed or pasted; allowsDecimals — whether to keep the point
//  Returns: the cleaned text
//----------------------------------------------------------------------------------
function cleanText(text: string, allowsDecimals: boolean): string {
  if (!allowsDecimals) return text.replace(/[^0-9]/g, '')
  const [wholePart, ...otherParts] = text.replace(/[^0-9.]/g, '').split('.')
  const cleanedText = otherParts.length === 0 ? wholePart : `${wholePart}.${otherParts.join('')}`
  return cleanedText
}

//----------------------------------------------------------------------------------
//  parseText — the number in a cleaned text
//  Params:  text — the cleaned text
//  Returns: the number, or null if there are no digits
//----------------------------------------------------------------------------------
function parseText(text: string): number | null {
  const parsedValue = /[0-9]/.test(text) ? Number(text) : null
  return parsedValue
}

//----------------------------------------------------------------------------------
//  formatValue — the text for a number when it is not being typed
//  Params:  value — the number or ''; decimals — the digits after the point, 0 for none added
//  Returns: the text
//----------------------------------------------------------------------------------
function formatValue(value: number | '', decimals: number): string {
  const text = value !== '' && decimals > 0 ? value.toFixed(decimals) : String(value)
  return text
}

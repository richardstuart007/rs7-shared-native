//==============================================================================================
//  1) DESCRIPTION
//    MyInputNumeric — input for a whole number, 0 or more, with the phone's number keyboard
//
//    Parameters:
//      value       — the number, or '' when the field is empty
//      onChange    — called with the number, or null when the field is emptied
//      borderColor — the outline; defaults to MyInput's
//      fonts       — the font names; defaults to App_dftFonts
//      ...rest     — all other MyInput props
//
//  2) NOTES
//    Everything but digits is removed, so a pasted '1,200' becomes 1200.
//
//  3) CHANGE HISTORY
//    2026-12-30 — new, from rs7-shared's MyInputNumeric: whole numbers only, no min or max
//==============================================================================================

import type { ComponentProps } from 'react'

import { MyInput } from './MyInput'

type Props = Omit<ComponentProps<typeof MyInput>, 'value' | 'onChange' | 'onChangeText'> & {
  value: number | ''
  onChange: (value: number | null) => void
}

export function MyInputNumeric({ value, onChange, ...rest }: Props) {
  const displayValue = String(value)

  return (
    <MyInput
      {...rest}
      value={displayValue}
      onChangeText={handleChangeText}
      keyboardType='number-pad'
    />
  )

  //----------------------------------------------------------------------------------------------
  //  handleChangeText — keeps the digits only and passes on the number
  //  Params:  text — the text typed or pasted
  //----------------------------------------------------------------------------------------------
  function handleChangeText(text: string): void {
    const digits = text.replace(/[^0-9]/g, '')
    const newValue = digits === '' ? null : Number(digits)
    onChange(newValue)
  }
}

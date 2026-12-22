'use client'

import { useEffect, useRef } from 'react'
import IMask, { type InputMask } from 'imask'
import { Input } from './ui'

interface TimeInputProps
  extends Omit<React.ComponentProps<'input'>, 'value' | 'onChange' | 'ref'> {
  value: string
  onChange: (hora: string) => void
}

/** Campo de hora com máscara HH:MM, de 00:00 a 23:59. */
export function TimeInput({ value, onChange, ...props }: TimeInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const maskRef = useRef<InputMask | null>(null)
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    if (!inputRef.current) return
    const mask = IMask(inputRef.current, {
      mask: 'HH:MM',
      blocks: {
        HH: { mask: IMask.MaskedRange, from: 0, to: 23 },
        MM: { mask: IMask.MaskedRange, from: 0, to: 59 },
      },
    })
    mask.on('accept', () => onChangeRef.current(mask.value))
    maskRef.current = mask
    return () => mask.destroy()
  }, [])

  useEffect(() => {
    if (maskRef.current && maskRef.current.value !== value) maskRef.current.value = value
  }, [value])

  return (
    <Input {...props} ref={inputRef} defaultValue={value} inputMode="numeric" placeholder="hh:mm" />
  )
}

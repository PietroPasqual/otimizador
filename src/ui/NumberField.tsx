import { useEffect, useState } from 'react'

interface Props {
  label: string
  value: number
  onChange: (v: number) => void
  percent?: boolean
  min?: number
  max?: number
  step?: number
}

const toText = (v: number, percent?: boolean) => {
  const x = percent ? v * 100 : v
  return Number.isFinite(x) ? String(Math.round(x * 1000) / 1000) : ''
}

export function NumberField({ label, value, onChange, percent, min, max, step }: Props) {
  const [text, setText] = useState(toText(value, percent))
  useEffect(() => {
    const parsed = Number(text.replace(',', '.'))
    const current = percent ? parsed / 100 : parsed
    if (Math.abs(current - value) > 1e-9) setText(toText(value, percent))
  }, [value, percent])

  return (
    <label className="field">
      <span>
        {label}
        {percent ? ' (%)' : ''}
      </span>
      <input
        type="number"
        inputMode="decimal"
        value={text}
        min={min}
        max={max}
        step={step ?? 'any'}
        onChange={(e) => {
          setText(e.target.value)
          const n = Number(e.target.value.replace(',', '.'))
          if (e.target.value.trim() !== '' && Number.isFinite(n)) onChange(percent ? n / 100 : n)
        }}
        onBlur={() => {
          const n = Number(text.replace(',', '.'))
          if (text.trim() === '' || !Number.isFinite(n)) {
            setText(toText(value, percent))
            return
          }
          let clamped = n
          if (min !== undefined) clamped = Math.max(min, clamped)
          if (max !== undefined) clamped = Math.min(max, clamped)
          const next = percent ? clamped / 100 : clamped
          if (Math.abs(next - value) > 1e-9) onChange(next)
          setText(toText(next, percent))
        }}
      />
    </label>
  )
}

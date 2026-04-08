'use client'

import { Slider } from '@/components/ui/slider'

interface ParameterSliderProps {
  label: string
  value: number
  min: number
  max: number
  step: number
  unit?: string
  prefix?: string
  decimals?: number
  onChange: (value: number) => void
}

export function ParameterSlider({
  label,
  value,
  min,
  max,
  step,
  unit = '',
  prefix = '',
  decimals = 0,
  onChange,
}: ParameterSliderProps) {
  const formatValue = (v: number) => {
    const formatted = decimals > 0 ? v.toFixed(decimals) : v.toLocaleString('fr-FR')
    return `${prefix}${formatted}${unit ? ' ' + unit : ''}`
  }

  return (
    <div className="flex items-center gap-3 py-1.5">
      <label className="text-xs text-muted-foreground min-w-[180px] sm:min-w-[200px]">
        {label}
      </label>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([v]) => onChange(v)}
        className="flex-1"
      />
      <span className="text-xs font-medium min-w-[80px] text-right tabular-nums">
        {formatValue(value)}
      </span>
    </div>
  )
}

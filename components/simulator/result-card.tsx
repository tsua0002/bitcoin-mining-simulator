import { cn } from '@/lib/utils'

interface ResultCardProps {
  label: string
  value: string
  variant?: 'default' | 'green' | 'red' | 'blue' | 'purple'
}

export function ResultCard({ label, value, variant = 'default' }: ResultCardProps) {
  const valueClasses = cn(
    'text-lg font-medium tabular-nums',
    variant === 'green' && 'text-emerald-600',
    variant === 'red' && 'text-red-500',
    variant === 'blue' && 'text-blue-500',
    variant === 'purple' && 'text-violet-500'
  )

  return (
    <div className="bg-secondary/50 rounded-lg p-3 min-w-[130px] flex-1 border border-border/30">
      <p className="text-[11px] text-muted-foreground leading-tight mb-0.5">{label}</p>
      <p className={valueClasses}>{value}</p>
    </div>
  )
}

'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import type { CostItem } from '@/lib/mining-calculator'
import { formatCurrency } from '@/lib/mining-calculator'

interface CostChartProps {
  costs: CostItem[]
  totalCost: number
  language?: 'fr' | 'en'
}

export function CostChart({ costs, totalCost, language = 'fr' }: CostChartProps) {
  const data = costs.map((c) => ({
    name: c.nom,
    value: Math.round(c.valeur),
    color: c.couleur,
    percent: totalCost > 0 ? ((c.valeur / totalCost) * 100).toFixed(1) : '0',
  }))

  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start">
      {/* Tableau des coûts */}
      <div className="flex-1 min-w-[280px]">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-2 font-normal text-muted-foreground">{language === 'fr' ? 'Poste' : 'Item'}</th>
              <th className="text-right py-2 px-2 font-normal text-muted-foreground">{language === 'fr' ? '$/période' : '$/period'}</th>
              <th className="text-right py-2 px-2 font-normal text-muted-foreground">%</th>
            </tr>
          </thead>
          <tbody>
            {costs.map((cost) => (
              <tr key={cost.nom} className="border-b border-border/50">
                <td className="py-2 px-2">{cost.nom}</td>
                <td className="py-2 px-2 text-right tabular-nums">
                  {formatCurrency(Math.round(cost.valeur))}
                </td>
                <td className="py-2 px-2 text-right tabular-nums">
                  {totalCost > 0 ? ((cost.valeur / totalCost) * 100).toFixed(1) : '-'}%
                </td>
              </tr>
            ))}
            <tr className="font-medium">
              <td className="py-2 px-2">{language === 'fr' ? 'Total' : 'Total'}</td>
              <td className="py-2 px-2 text-right tabular-nums">
                {formatCurrency(Math.round(totalCost))}
              </td>
              <td className="py-2 px-2 text-right">100%</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Graphique donut */}
      <div className="w-[220px] h-[220px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={90}
              paddingAngle={1}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{
                backgroundColor: 'var(--popover)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Légende */}
      <div className="flex flex-wrap gap-3 lg:flex-col lg:gap-2">
        {costs.map((cost) => (
          <div key={cost.nom} className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <span
              className="w-2.5 h-2.5 rounded-sm shrink-0"
              style={{ backgroundColor: cost.couleur }}
            />
            <span>
              {cost.nom}{' '}
              {totalCost > 0 && (
                <span className="text-foreground">
                  {((cost.valeur / totalCost) * 100).toFixed(0)}%
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

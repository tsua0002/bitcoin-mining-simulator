'use client'

import type { SimulatorParams, SimulatorResults } from '@/lib/mining-calculator'
import { formatCurrency, formatPercent, MOIS_PAR_PERIODE } from '@/lib/mining-calculator'
import { cn } from '@/lib/utils'

interface SensitivityTableProps {
  params: SimulatorParams
  results: SimulatorResults
}

export function SensitivityTable({ params, results }: SensitivityTableProps) {
  const prices = [30000, 40000, 50000, 60000, 80000, 100000, 120000, 150000, 200000, 250000]

  // Recalculer les coûts fixes (hors pool fees et conversion qui dépendent du prix)
  const fixedCosts = results.couts
    .filter((c) => c.nom !== 'Pool fees' && c.nom !== 'Conversion fiat')
    .reduce((sum, c) => sum + c.valeur, 0)

  const totalBTC = results.btcMinesAjuste + results.feesBTC

  const rows = prices.map((price) => {
    const rev = totalBTC * price
    const poolCost = rev * (params.poolFee / 100)
    const convCost = rev * (params.spreadConversion / 100)
    const tc = fixedCosts + poolCost + convCost
    const pr = rev - tc
    const tx = Math.max(0, pr) * (params.tauxImposition / 100)
    const pn = pr - tx
    const mg = rev > 0 ? pn / rev : 0

    return {
      price,
      revenue: rev,
      totalCost: tc,
      profitBefore: pr,
      profitAfter: pn,
      margin: mg,
    }
  })

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 px-3 font-normal text-muted-foreground">Prix BTC</th>
            <th className="text-right py-2 px-3 font-normal text-muted-foreground">Revenu</th>
            <th className="text-right py-2 px-3 font-normal text-muted-foreground">Coûts</th>
            <th className="text-right py-2 px-3 font-normal text-muted-foreground">
              Bénéf. avant impôt
            </th>
            <th className="text-right py-2 px-3 font-normal text-muted-foreground">
              Bénéf. après impôt
            </th>
            <th className="text-right py-2 px-3 font-normal text-muted-foreground">Marge nette</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.price} className="border-b border-border/50">
              <td className="py-2 px-3 tabular-nums">{formatCurrency(row.price)}</td>
              <td className="py-2 px-3 text-right tabular-nums">
                {formatCurrency(Math.round(row.revenue))}
              </td>
              <td className="py-2 px-3 text-right tabular-nums">
                {formatCurrency(Math.round(row.totalCost))}
              </td>
              <td
                className={cn(
                  'py-2 px-3 text-right tabular-nums',
                  row.profitBefore >= 0 ? 'text-emerald-600' : 'text-red-500'
                )}
              >
                {formatCurrency(Math.round(row.profitBefore))}
              </td>
              <td
                className={cn(
                  'py-2 px-3 text-right tabular-nums',
                  row.profitAfter >= 0 ? 'text-emerald-600' : 'text-red-500'
                )}
              >
                {formatCurrency(Math.round(row.profitAfter))}
              </td>
              <td className="py-2 px-3 text-right tabular-nums">{formatPercent(row.margin)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

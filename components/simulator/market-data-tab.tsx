'use client'

import { translations, type Language } from '@/lib/translations'
import { marketDataItems } from '@/lib/market-data'

interface MarketDataTabProps {
  language: Language
}

export function MarketDataTab({ language }: MarketDataTabProps) {
  const t = translations[language]
  const marketData = marketDataItems[language]

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-medium mb-4">
          {t.marketData}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">
                  {t.parameter}
                </th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  {t.lowValue}
                </th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">{t.median}</th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  {t.highValue}
                </th>
              </tr>
            </thead>
            <tbody>
              {marketData.map((row) => (
                <tr key={row.parametre} className="border-b border-border/50">
                  <td className="py-2 px-3">{row.parametre}</td>
                  {row.span ? (
                    <td className="py-2 px-3 text-right tabular-nums" colSpan={3}>
                      {row.bas}
                    </td>
                  ) : (
                    <>
                      <td className="py-2 px-3 text-right tabular-nums">{row.bas}</td>
                      <td className="py-2 px-3 text-right tabular-nums">{row.median}</td>
                      <td className="py-2 px-3 text-right tabular-nums">{row.haut}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-muted-foreground mt-4 leading-relaxed">
          {t.marketDataNote}
        </p>
      </section>
    </div>
  )
}

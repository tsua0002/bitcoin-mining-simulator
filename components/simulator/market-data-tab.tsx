'use client'

import { translations, type Language } from '@/lib/translations'

const marketData = [
  {
    parametre: 'Hashrate réseau (EH/s)',
    bas: '700',
    median: '900',
    haut: '1 200',
  },
  {
    parametre: 'Prix élec. industriel US ($/kWh)',
    bas: '0.035',
    median: '0.06',
    haut: '0.08',
  },
  {
    parametre: 'Prix élec. commercial US ($/kWh)',
    bas: '0.10',
    median: '0.136',
    haut: '0.16',
  },
  {
    parametre: 'Prix élec. Europe résidentiel ($/kWh)',
    bas: '0.20',
    median: '0.30',
    haut: '0.50',
  },
  {
    parametre: 'Prix ASIC top ($/TH)',
    bas: '12',
    median: '16',
    haut: '25',
  },
  {
    parametre: 'Efficacité ASIC top (J/TH)',
    bas: '12',
    median: '16',
    haut: '20',
  },
  {
    parametre: 'Prix Antminer S21+ ($)',
    bas: '3 500',
    median: '4 000',
    haut: '5 000',
  },
  {
    parametre: 'Prix Antminer S21 XP Hydro ($)',
    bas: '8 000',
    median: '10 000',
    haut: '12 000',
  },
  {
    parametre: 'Consommation réseau/jour',
    bas: '167 GWh',
    median: '384 GWh',
    haut: '450 GWh',
  },
  {
    parametre: 'Coût élec seule/BTC (fourchette)',
    bas: '$27 000',
    median: '$47 000',
    haut: '$80 000',
  },
  {
    parametre: 'Coût all-in industriel/BTC',
    bas: '$40 000',
    median: '$55 000',
    haut: '$75 000',
  },
  {
    parametre: 'Break-even élec (top HW)',
    bas: '~$0.07/kWh à BTC $100k',
    median: '',
    haut: '',
    span: true,
  },
  {
    parametre: 'Élec en % coûts opérationnels',
    bas: '60%',
    median: '70%',
    haut: '80%',
  },
  {
    parametre: 'Croissance hashrate/an',
    bas: '25%',
    median: '40%',
    haut: '55%',
  },
  {
    parametre: 'Transaction fees/bloc (BTC)',
    bas: '0.03',
    median: '0.10',
    haut: '0.50+',
  },
  {
    parametre: 'Uptime industriel',
    bas: '93%',
    median: '96%',
    haut: '99%',
  },
  {
    parametre: 'Durée vie compétitive ASIC',
    bas: '12 mois',
    median: '18 mois',
    haut: '24 mois',
  },
  {
    parametre: 'Conteneur mining 40ft ($)',
    bas: '15 000',
    median: '30 000',
    haut: '50 000',
  },
  {
    parametre: 'Capacité/conteneur (machines)',
    bas: '100',
    median: '200',
    haut: '300',
  },
  {
    parametre: 'Install. électrique/MW ($)',
    bas: '5 000',
    median: '12 000',
    haut: '20 000',
  },
]

interface MarketDataTabProps {
  language: Language
}

export function MarketDataTab({ language }: MarketDataTabProps) {
  const t = translations[language]

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-medium mb-4">
          {language === 'fr' ? 'Données estimées 2025-2026' : 'Estimated data 2025-2026'}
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

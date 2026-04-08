'use client'

import { ExternalLink } from 'lucide-react'
import { translations, type Language } from '@/lib/translations'
import { sourceItems } from '@/lib/sources-data'

const sources = [
  {
    donnee: 'Hashrate réseau (temps réel)',
    source: 'Hashrate Index',
    url: 'https://hashrateindex.com',
    frequence: 'Temps réel',
  },
  {
    donnee: 'Hashrate réseau',
    source: 'Blockchain.com',
    url: 'https://www.blockchain.com/explorer/charts/hash-rate',
    frequence: 'Quotidien',
  },
  {
    donnee: 'Difficulté réseau',
    source: 'BTC.com',
    url: 'https://btc.com/stats/diff',
    frequence: '~14 jours',
  },
  {
    donnee: 'Consommation élec. mining',
    source: 'Cambridge CBECI',
    url: 'https://ccaf.io/cbnsi/cbeci',
    frequence: 'Quotidien',
  },
  {
    donnee: 'Distribution géo. hashrate',
    source: 'Cambridge CBECI',
    url: 'https://ccaf.io/cbnsi/cbeci/mining_map',
    frequence: 'Trimestriel',
  },
  {
    donnee: 'Prix élec. US (commercial)',
    source: 'EIA (U.S. Energy Info Admin)',
    url: 'https://www.eia.gov/electricity/monthly/',
    frequence: 'Mensuel',
  },
  {
    donnee: 'Prix élec. Europe',
    source: 'Eurostat',
    url: 'https://ec.europa.eu/eurostat/web/energy/database',
    frequence: 'Semestriel',
  },
  {
    donnee: 'Prix BTC (temps réel)',
    source: 'CoinGecko',
    url: 'https://www.coingecko.com/en/coins/bitcoin',
    frequence: 'Temps réel',
  },
  {
    donnee: 'Prix BTC',
    source: 'Coinbase / Kraken API',
    url: 'https://docs.cloud.coinbase.com',
    frequence: 'Temps réel',
  },
  {
    donnee: 'Transaction fees/bloc',
    source: 'Mempool.space',
    url: 'https://mempool.space',
    frequence: 'Temps réel',
  },
  {
    donnee: 'Profitabilité ASIC',
    source: 'WhatToMine',
    url: 'https://whattomine.com/asic',
    frequence: 'Quotidien',
  },
  {
    donnee: 'Profitabilité par modèle',
    source: 'ASIC Miner Value',
    url: 'https://www.asicminervalue.com',
    frequence: 'Quotidien',
  },
  {
    donnee: 'Prix hardware ASIC',
    source: 'Bitmain (officiel)',
    url: 'https://www.bitmain.com',
    frequence: 'Variable',
  },
  {
    donnee: 'Prix hardware (marché sec.)',
    source: 'Kaboomracks / eBay',
    url: 'https://kaboomracks.com',
    frequence: 'Variable',
  },
  {
    donnee: 'Mining containers',
    source: 'QuoteColo',
    url: 'https://www.quotecolo.com/bitcoin-miner-container/',
    frequence: 'Variable',
  },
  {
    donnee: 'Hosting / colocation',
    source: 'Sazmining',
    url: 'https://www.sazmining.com',
    frequence: 'Variable',
  },
  {
    donnee: 'Coût moyen mining/BTC',
    source: 'MacroMicro',
    url: 'https://en.macromicro.me/charts/29435/bitcoin-production-total-cost',
    frequence: 'Quotidien',
  },
  {
    donnee: 'Régulation mining/pays',
    source: 'Library of Congress',
    url: 'https://tile.loc.gov/storage-services/service/ll/llglrd/2021687419/2021687419.pdf',
    frequence: 'Annuel',
  },
]

export function SourcesTab({ language }: { language: Language }) {
  const t = translations[language]
  const sources = sourceItems[language]
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-medium mb-4">
          {t.dataSources}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">
                  {t.sourceHeaderData}
                </th>
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">
                  {t.sourceHeaderSource}
                </th>
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">
                  {t.sourceHeaderURL}
                </th>
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">
                  {t.sourceHeaderFrequency}
                </th>
              </tr>
            </thead>
            <tbody>
              {sources.map((row, i) => (
                <tr key={i} className="border-b border-border/50">
                  <td className="py-2 px-3">{row.donnee}</td>
                  <td className="py-2 px-3">{row.source}</td>
                  <td className="py-2 px-3">
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                    >
                      {new URL(row.url).hostname.replace('www.', '')}
                      <ExternalLink className="size-3" />
                    </a>
                  </td>
                  <td className="py-2 px-3">{row.frequence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-muted-foreground mt-4 leading-relaxed">
          {t.sourcesNote}
        </p>
      </section>
    </div>
  )
}

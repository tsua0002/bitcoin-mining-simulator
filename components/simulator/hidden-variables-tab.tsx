'use client'

import { ResultCard } from './result-card'
import type { SimulatorParams, SimulatorResults } from '@/lib/mining-calculator'
import {
  formatCurrency,
  formatPercent,
  JOURS_PAR_PERIODE,
  MOIS_PAR_PERIODE,
  BTC_TOTAL_PERIODE,
} from '@/lib/mining-calculator'
import { translations, type Language } from '@/lib/translations'

interface HiddenVariablesTabProps {
  params: SimulatorParams
  results: SimulatorResults
  language: Language
}

export function HiddenVariablesTab({ params, results, language }: HiddenVariablesTabProps) {
  const t = translations[language]
  // Calcul du bénéfice naïf (statique, sans ajustements)
  const farmTH = params.nombreASICs * params.hashrateMachine
  const netTH = params.hashrateReseau * 1e6
  const shareStatic = farmTH / netTH
  const btcStatic = shareStatic * BTC_TOTAL_PERIODE

  const kwhDay = (params.nombreASICs * params.wattsMachine * 24) / 1000
  const elecBase = kwhDay * JOURS_PAR_PERIODE * params.electricite
  const coolBase = elecBase * (params.refroidissement / 100)
  const infraP = params.nombreASICs * params.infraMachineMois * MOIS_PAR_PERIODE
  const maintP = params.nombreASICs * params.maintenanceMachineMois * MOIS_PAR_PERIODE
  const hwTot = params.nombreASICs * params.prixMachine
  const amortHW = (hwTot / params.amortissementHW) * MOIS_PAR_PERIODE
  const revStaticBrut = btcStatic * params.prixBTC
  const poolCostStatic = revStaticBrut * (params.poolFee / 100)

  const costNaive = elecBase + coolBase + infraP + maintP + amortHW + poolCostStatic
  const profitNaive = revStaticBrut - costNaive

  const ecart = results.beneficeNet - profitNaive
  const reduction = profitNaive > 0 ? (profitNaive - results.beneficeNet) / profitNaive : 0

  // Calcul des impacts détaillés
  const G = params.croissanceHashrate / 100
  const dilution = G > 0 ? Math.log(1 + G) / G : 1
  const shareAvg = (shareStatic * dilution) / (1 + G)
  const btcDiluted = shareAvg * BTC_TOTAL_PERIODE
  const U = params.uptime / 100

  const impactDilution = (btcDiluted - btcStatic) * params.prixBTC
  const impactDowntime = (btcDiluted * U - btcDiluted) * params.prixBTC
  const impactFees = results.feesBTC * params.prixBTC

  const avgElecRate = params.electricite * (1 + params.inflationElec / 100 / 2)
  const elecAjuste = kwhDay * JOURS_PAR_PERIODE * avgElecRate
  const impactInflationElec = elecAjuste - elecBase

  const amortCX = (params.capexInfra / params.amortCapex) * MOIS_PAR_PERIODE
  const investTotal = hwTot + params.capexInfra
  const capCost = investTotal * (params.coutCapital / 100) * (JOURS_PAR_PERIODE / 365)
  const convCost = results.revenuBrut * (params.spreadConversion / 100)

  const adjustments = [
    {
      nom: `${t.dilutionImpact} (${params.croissanceHashrate}%/an)`,
      impactRevenu: formatCurrency(Math.round(impactDilution)),
      impactCouts: '$0',
      effetNet: formatCurrency(Math.round(impactDilution)),
    },
    {
      nom: `${t.downtimeImpact} (${100 - params.uptime}%)`,
      impactRevenu: formatCurrency(Math.round(impactDowntime)),
      impactCouts: '$0',
      effetNet: formatCurrency(Math.round(impactDowntime)),
    },
    {
      nom: t.feesImpact,
      impactRevenu: '+' + formatCurrency(Math.round(impactFees)),
      impactCouts: '$0',
      effetNet: '+' + formatCurrency(Math.round(impactFees)),
    },
    {
      nom: `${t.electricityInflationImpact} (+${params.inflationElec}%/an)`,
      impactRevenu: '$0',
      impactCouts: '+' + formatCurrency(Math.round(impactInflationElec)),
      effetNet: '-' + formatCurrency(Math.round(impactInflationElec)),
    },
    {
      nom: t.capexAmortization,
      impactRevenu: '$0',
      impactCouts: '+' + formatCurrency(Math.round(amortCX)),
      effetNet: '-' + formatCurrency(Math.round(amortCX)),
    },
    {
      nom: `${t.capitalCost} (${params.coutCapital}%)`,
      impactRevenu: '$0',
      impactCouts: '+' + formatCurrency(Math.round(capCost)),
      effetNet: '-' + formatCurrency(Math.round(capCost)),
    },
    {
      nom: `${t.conversionFiat} (${params.spreadConversion}%)`,
      impactRevenu: '$0',
      impactCouts: '+' + formatCurrency(Math.round(convCost)),
      effetNet: '-' + formatCurrency(Math.round(convCost)),
    },
    {
      nom: `${t.taxation} (${params.tauxImposition}%)`,
      impactRevenu: '$0',
      impactCouts: '+' + formatCurrency(Math.round(results.impot)),
      effetNet: '-' + formatCurrency(Math.round(results.impot)),
    },
  ]

  const totalAjustRevenu = impactDilution + impactDowntime + impactFees
  const totalAjustCouts = results.coutsTotaux - costNaive

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-medium mb-3">{t.hiddenVariablesImpact}</h3>
        <p className="text-xs text-muted-foreground mb-4">
          {t.naiveVsAdjusted}
        </p>

        <div className="flex flex-wrap gap-3 mb-4">
          <ResultCard
            label={t.naiveBenefit}
            value={formatCurrency(Math.round(profitNaive))}
            variant={profitNaive >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label={t.realBenefit}
            value={formatCurrency(Math.round(results.beneficeNet))}
            variant={results.beneficeNet >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label={t.gap}
            value={formatCurrency(Math.round(ecart))}
            variant="red"
          />
          <ResultCard
            label={t.reduction}
            value={profitNaive > 0 ? formatPercent(reduction) : 'N/A'}
            variant="red"
          />
        </div>
      </section>

      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-medium mb-4">{t.adjustmentDecomposition}</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">{t.variable}</th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  {t.impactOnRevenue}
                </th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  {t.impactOnCosts}
                </th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  {t.netEffect}
                </th>
              </tr>
            </thead>
            <tbody>
              {adjustments.map((adj) => (
                <tr key={adj.nom} className="border-b border-border/50">
                  <td className="py-2 px-3">{adj.nom}</td>
                  <td className="py-2 px-3 text-right tabular-nums">{adj.impactRevenu}</td>
                  <td className="py-2 px-3 text-right tabular-nums">{adj.impactCouts}</td>
                  <td className="py-2 px-3 text-right tabular-nums">{adj.effetNet}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-3 mt-4">
          <ResultCard
            label={t.totalAdjustmentsRevenue}
            value={formatCurrency(Math.round(totalAjustRevenu))}
            variant={totalAjustRevenu >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label={t.totalAdjustmentsCosts}
            value={formatCurrency(Math.round(totalAjustCouts))}
            variant="red"
          />
          <ResultCard
            label={t.taxImpact}
            value={'-' + formatCurrency(Math.round(results.impot))}
            variant="red"
          />
        </div>
      </div>
    </div>
  )
}

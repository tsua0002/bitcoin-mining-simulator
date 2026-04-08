'use client'

import { ResultCard } from './result-card'
import { PoissonChart } from './poisson-chart'
import type { SimulatorResults } from '@/lib/mining-calculator'
import { poisson, JOURS_PAR_PERIODE } from '@/lib/mining-calculator'
import { translations, type Language } from '@/lib/translations'

interface ProbabilityTabProps {
  results: SimulatorResults
  language: Language
}

export function ProbabilityTab({ results, language }: ProbabilityTabProps) {
  const t = translations[language]
  const lambda = results.blocsAttendus

  const p0 = poisson(0, lambda)
  const p1 = poisson(1, lambda)
  const p2 = poisson(2, lambda)
  const p3plus = 1 - p0 - p1 - p2

  // Calcul des périodes nécessaires pour convergence
  const targets = [0.1, 0.05, 0.01]
  const convergence = targets.map((t) => {
    const nP = lambda > 0 ? Math.ceil(1 / (t * t * lambda)) : Infinity
    const yrs = ((nP * JOURS_PAR_PERIODE) / 365).toFixed(1)
    return {
      target: t,
      periods: nP,
      years: yrs,
    }
  })

  // Générer les données Poisson pour le graphique
  const maxK = Math.max(10, Math.ceil(lambda + 4 * Math.sqrt(Math.max(lambda, 1))))
  const poissonData: { k: number; prob: number; cumulative: number }[] = []
  let cumulative = 0
  for (let k = 0; k <= maxK; k++) {
    const prob = poisson(k, lambda)
    cumulative += prob
    if (prob > 0.0001) {
      poissonData.push({ k, prob: prob * 100, cumulative: cumulative * 100 })
    }
  }

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-medium mb-3">{t.discreteVsAverage}</h3>
        <p className="text-sm text-foreground mb-4 leading-relaxed">
          {t.blockReality}
        </p>

        <div className="flex flex-wrap gap-3 mb-4">
          <ResultCard
            label={t.expectedBlocksLabel}
            value={lambda.toFixed(2)}
            variant="blue"
          />
          <ResultCard
            label={t.expectedBTCLabel}
            value={results.btcMinesAjuste.toFixed(3)}
            variant="blue"
          />
          <ResultCard label={t.btcPerBlockLabel} value="3.125 (exactly)" />
          <ResultCard label={t.standardDeviationLabel} value={Math.sqrt(lambda).toFixed(2)} />
        </div>

        <div className="flex flex-wrap gap-3">
          <ResultCard
            label={t.p0Label}
            value={(p0 * 100).toFixed(2) + '%'}
            variant={p0 > 0.3 ? 'red' : 'default'}
          />
          <ResultCard label={t.p1Label} value={(p1 * 100).toFixed(2) + '%'} />
          <ResultCard label={t.p2Label} value={(p2 * 100).toFixed(2) + '%'} />
          <ResultCard
            label={t.p3plusLabel}
            value={(p3plus * 100).toFixed(2) + '%'}
            variant="green"
          />
        </div>
      </section>

      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-medium mb-2">
          {t.poissonDistribution}
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          {language === 'fr'
            ? `Probabilité de gagner exactement k blocs sur 52 500 tentatives, avec votre part réseau actuelle :`
            : `Probability of winning exactly k blocks out of 52,500 attempts, with your current network share:`}
        </p>
        <PoissonChart data={poissonData} />

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">
                  {language === 'fr' ? 'k blocs' : 'k blocks'}
                </th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  {language === 'fr' ? 'BTC reçus' : 'BTC received'}
                </th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  {language === 'fr' ? 'P(exactement k)' : 'P(exactly k)'}
                </th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  {language === 'fr' ? 'P(≤ k) cumulée' : 'P(≤ k) cumulative'}
                </th>
              </tr>
            </thead>
            <tbody>
              {poissonData.slice(0, 15).map((row) => (
                <tr key={row.k} className="border-b border-border/50">
                  <td className="py-2 px-3 tabular-nums">{row.k}</td>
                  <td className="py-2 px-3 text-right tabular-nums">
                    {(row.k * 3.125).toFixed(3)}
                  </td>
                  <td className="py-2 px-3 text-right tabular-nums">{row.prob.toFixed(3)}%</td>
                  <td className="py-2 px-3 text-right tabular-nums">
                    {row.cumulative.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-medium mb-2">{t.convergenceToAverage}</h3>
        <p className="text-xs text-muted-foreground mb-4">
          {t.convergenceNote}
        </p>

        <div className="flex flex-wrap gap-3">
          {convergence.map((c) => (
            <ResultCard
              key={c.target}
              label={`${language === 'fr' ? 'Écart-type < ' : 'Std dev < '}${(c.target * 100).toFixed(0)}%`}
              value={
                c.periods > 1000
                  ? language === 'fr' ? '> 1000 périodes' : '> 1000 periods'
                  : `${c.periods} ${language === 'fr' ? 'périodes' : 'periods'} (~${c.years} ${language === 'fr' ? 'ans' : 'years'})`
              }
            />
          ))}
          <ResultCard
            label={language === 'fr' ? 'Conseil' : 'Advice'}
            value={lambda < 10 ? t.advicePoolMining : t.adviceVarianceAcceptable}
            variant={lambda < 10 ? 'red' : 'green'}
          />
        </div>

        <p className="text-[11px] text-muted-foreground mt-3 leading-relaxed">
          {language === 'fr'
            ? 'Formule : écart-type relatif = 1/sqrt(lambda × n_périodes). Lambda = blocs attendus par période.'
            : 'Formula: relative standard deviation = 1/sqrt(lambda × n_periods). Lambda = expected blocks per period.'}
        </p>
      </div>
    </div>
  )
}

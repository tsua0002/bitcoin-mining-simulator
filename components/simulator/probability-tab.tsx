'use client'

import { ResultCard } from './result-card'
import { PoissonChart } from './poisson-chart'
import type { SimulatorResults } from '@/lib/mining-calculator'
import { poisson, JOURS_PAR_PERIODE } from '@/lib/mining-calculator'

interface ProbabilityTabProps {
  results: SimulatorResults
}

export function ProbabilityTab({ results }: ProbabilityTabProps) {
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
        <h3 className="text-sm font-medium mb-3">Réalité discrète vs moyenne statistique</h3>
        <p className="text-sm text-foreground mb-4 leading-relaxed">
          Quand on gagne un bloc, on reçoit exactement{' '}
          <strong className="font-semibold">3.125 BTC</strong> (+ fees). Pas{' '}
          {results.btcMinesAjuste.toFixed(4)}. Le chiffre moyen ne se matérialise que sur un grand
          nombre de blocs. Avec une petite part du réseau, on peut passer des semaines sans bloc,
          puis en gagner 2 d&apos;un coup.
        </p>

        <div className="flex flex-wrap gap-3 mb-4">
          <ResultCard
            label="Lambda (blocs attendus)"
            value={lambda.toFixed(2)}
            variant="blue"
          />
          <ResultCard
            label="BTC moyen attendu"
            value={results.btcMinesAjuste.toFixed(3)}
            variant="blue"
          />
          <ResultCard label="BTC par bloc gagné" value="3.125 (exactement)" />
          <ResultCard label="Écart-type (blocs)" value={Math.sqrt(lambda).toFixed(2)} />
        </div>

        <div className="flex flex-wrap gap-3">
          <ResultCard
            label="P(0 bloc) = 0 BTC"
            value={(p0 * 100).toFixed(2) + '%'}
            variant={p0 > 0.3 ? 'red' : 'default'}
          />
          <ResultCard label="P(1 bloc) = 3.125 BTC" value={(p1 * 100).toFixed(2) + '%'} />
          <ResultCard label="P(2 blocs) = 6.250 BTC" value={(p2 * 100).toFixed(2) + '%'} />
          <ResultCard
            label="P(≥3 blocs)"
            value={(p3plus * 100).toFixed(2) + '%'}
            variant="green"
          />
        </div>
      </section>

      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-medium mb-2">
          Distribution de Poisson — blocs gagnés sur la période
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Probabilité de gagner exactement k blocs sur 52 500 tentatives, avec votre part réseau
          actuelle :
        </p>
        <PoissonChart data={poissonData} />

        <div className="overflow-x-auto mt-4">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">k blocs</th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  BTC reçus
                </th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  P(exactement k)
                </th>
                <th className="text-right py-2 px-3 font-normal text-muted-foreground">
                  P(≤ k) cumulée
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
        <h3 className="text-sm font-medium mb-2">Convergence vers la moyenne — horizon temporel</h3>
        <p className="text-xs text-muted-foreground mb-4">
          Nombre de périodes (×52 500 blocs) nécessaires pour que l&apos;écart-type relatif passe
          sous un seuil :
        </p>

        <div className="flex flex-wrap gap-3">
          {convergence.map((c) => (
            <ResultCard
              key={c.target}
              label={`Écart-type < ${(c.target * 100).toFixed(0)}%`}
              value={
                c.periods > 1000
                  ? '> 1000 périodes'
                  : `${c.periods} périodes (~${c.years} ans)`
              }
            />
          ))}
          <ResultCard
            label="Conseil"
            value={lambda < 10 ? 'Pool mining recommandé' : 'Variance acceptable'}
            variant={lambda < 10 ? 'red' : 'green'}
          />
        </div>

        <p className="text-[11px] text-muted-foreground mt-3 leading-relaxed">
          Formule : écart-type relatif = 1/sqrt(lambda × n_périodes). Lambda = blocs attendus par
          période.
        </p>
      </div>
    </div>
  )
}

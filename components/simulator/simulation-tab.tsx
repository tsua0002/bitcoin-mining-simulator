'use client'

import { ParameterSlider } from './parameter-slider'
import { ResultCard } from './result-card'
import { CostChart } from './cost-chart'
import { SensitivityTable } from './sensitivity-table'
import type { SimulatorParams, SimulatorResults } from '@/lib/mining-calculator'
import {
  formatNumber,
  formatCurrency,
  formatPercent,
  JOURS_PAR_PERIODE,
} from '@/lib/mining-calculator'

interface SimulationTabProps {
  params: SimulatorParams
  results: SimulatorResults
  onParamChange: <K extends keyof SimulatorParams>(key: K, value: SimulatorParams[K]) => void
}

export function SimulationTab({ params, results, onParamChange }: SimulationTabProps) {
  return (
    <div className="space-y-6">
      {/* Paramètres ferme */}
      <section>
        <h3 className="text-sm font-medium mb-3">Paramètres ferme</h3>
        <ParameterSlider
          label="Nombre ASICs (N)"
          value={params.nombreASICs}
          min={10}
          max={5000}
          step={10}
          onChange={(v) => onParamChange('nombreASICs', v)}
        />
        <ParameterSlider
          label="Hashrate/machine (TH/s)"
          value={params.hashrateMachine}
          min={100}
          max={500}
          step={10}
          unit="TH/s"
          onChange={(v) => onParamChange('hashrateMachine', v)}
        />
        <ParameterSlider
          label="Watts/machine"
          value={params.wattsMachine}
          min={1500}
          max={6000}
          step={50}
          unit="W"
          onChange={(v) => onParamChange('wattsMachine', v)}
        />
        <ParameterSlider
          label="Prix/machine ($)"
          value={params.prixMachine}
          min={1000}
          max={15000}
          step={100}
          prefix="$"
          onChange={(v) => onParamChange('prixMachine', v)}
        />
      </section>

      {/* Marché */}
      <section>
        <h3 className="text-sm font-medium mb-3">Marché</h3>
        <ParameterSlider
          label="Prix BTC ($)"
          value={params.prixBTC}
          min={20000}
          max={500000}
          step={1000}
          prefix="$"
          onChange={(v) => onParamChange('prixBTC', v)}
        />
        <ParameterSlider
          label="Hashrate réseau (EH/s)"
          value={params.hashrateReseau}
          min={300}
          max={2000}
          step={10}
          unit="EH/s"
          onChange={(v) => onParamChange('hashrateReseau', v)}
        />
        <ParameterSlider
          label="Croissance hashrate/an (%)"
          value={params.croissanceHashrate}
          min={0}
          max={80}
          step={5}
          unit="%"
          onChange={(v) => onParamChange('croissanceHashrate', v)}
        />
      </section>

      {/* Coûts opérationnels */}
      <section>
        <h3 className="text-sm font-medium mb-3">Coûts opérationnels</h3>
        <ParameterSlider
          label="Électricité ($/kWh)"
          value={params.electricite}
          min={0.02}
          max={0.2}
          step={0.005}
          prefix="$"
          decimals={3}
          onChange={(v) => onParamChange('electricite', v)}
        />
        <ParameterSlider
          label="Inflation élec/an (%)"
          value={params.inflationElec}
          min={0}
          max={15}
          step={1}
          unit="%"
          onChange={(v) => onParamChange('inflationElec', v)}
        />
        <ParameterSlider
          label="Refroidissement (% élec)"
          value={params.refroidissement}
          min={10}
          max={35}
          step={1}
          unit="%"
          onChange={(v) => onParamChange('refroidissement', v)}
        />
        <ParameterSlider
          label="Infra/machine/mois ($)"
          value={params.infraMachineMois}
          min={10}
          max={100}
          step={5}
          prefix="$"
          onChange={(v) => onParamChange('infraMachineMois', v)}
        />
        <ParameterSlider
          label="Maintenance/machine/mois ($)"
          value={params.maintenanceMachineMois}
          min={5}
          max={40}
          step={1}
          prefix="$"
          onChange={(v) => onParamChange('maintenanceMachineMois', v)}
        />
        <ParameterSlider
          label="Divers/machine/mois ($)"
          value={params.diversMachineMois}
          min={0}
          max={30}
          step={1}
          prefix="$"
          onChange={(v) => onParamChange('diversMachineMois', v)}
        />
        <ParameterSlider
          label="Pool fee (%)"
          value={params.poolFee}
          min={0}
          max={5}
          step={0.5}
          unit="%"
          onChange={(v) => onParamChange('poolFee', v)}
        />
        <ParameterSlider
          label="Fees moyen/bloc (BTC)"
          value={params.feesMoyenBloc}
          min={0}
          max={1}
          step={0.01}
          unit="BTC"
          decimals={2}
          onChange={(v) => onParamChange('feesMoyenBloc', v)}
        />
      </section>

      {/* Variables financières */}
      <section>
        <h3 className="text-sm font-medium mb-3">Variables financières</h3>
        <ParameterSlider
          label="Amortissement HW (mois)"
          value={params.amortissementHW}
          min={12}
          max={48}
          step={6}
          unit="mois"
          onChange={(v) => onParamChange('amortissementHW', v)}
        />
        <ParameterSlider
          label="CAPEX infra ($)"
          value={params.capexInfra}
          min={0}
          max={500000}
          step={5000}
          prefix="$"
          onChange={(v) => onParamChange('capexInfra', v)}
        />
        <ParameterSlider
          label="Amort CAPEX (mois)"
          value={params.amortCapex}
          min={12}
          max={60}
          step={6}
          unit="mois"
          onChange={(v) => onParamChange('amortCapex', v)}
        />
        <ParameterSlider
          label="Coût capital/an (%)"
          value={params.coutCapital}
          min={0}
          max={20}
          step={1}
          unit="%"
          onChange={(v) => onParamChange('coutCapital', v)}
        />
        <ParameterSlider
          label="Taux imposition (%)"
          value={params.tauxImposition}
          min={0}
          max={40}
          step={1}
          unit="%"
          onChange={(v) => onParamChange('tauxImposition', v)}
        />
        <ParameterSlider
          label="Spread conversion (%)"
          value={params.spreadConversion}
          min={0}
          max={2}
          step={0.1}
          unit="%"
          decimals={1}
          onChange={(v) => onParamChange('spreadConversion', v)}
        />
        <ParameterSlider
          label="Uptime (%)"
          value={params.uptime}
          min={85}
          max={100}
          step={1}
          unit="%"
          onChange={(v) => onParamChange('uptime', v)}
        />
      </section>

      {/* Résultats */}
      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-medium mb-4">
          Résultats — période de 52 500 blocs (~{JOURS_PAR_PERIODE.toFixed(2)} jours)
        </h3>
        
        <div className="flex flex-wrap gap-3 mb-3">
          <ResultCard
            label="Part réseau (statique)"
            value={results.partReseauStatique.toExponential(2)}
          />
          <ResultCard
            label="Part réseau (moy. diluée)"
            value={results.partReseauDiluee.toExponential(2)}
          />
          <ResultCard
            label="BTC minés (statique)"
            value={results.btcMinesStatique.toFixed(3)}
            variant="blue"
          />
          <ResultCard
            label="BTC minés (ajusté dilution+uptime)"
            value={results.btcMinesAjuste.toFixed(3)}
            variant="blue"
          />
        </div>

        <div className="flex flex-wrap gap-3 mb-3">
          <ResultCard
            label="Blocs attendus (lambda)"
            value={results.blocsAttendus.toFixed(2)}
            variant="blue"
          />
          <ResultCard
            label="+ Fees BTC"
            value={results.feesBTC.toFixed(3)}
          />
          <ResultCard
            label="Revenu brut ($)"
            value={formatCurrency(Math.round(results.revenuBrut))}
            variant="blue"
          />
          <ResultCard
            label="Coûts totaux ($)"
            value={formatCurrency(Math.round(results.coutsTotaux))}
            variant="red"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <ResultCard
            label="Bénéfice avant impôt"
            value={formatCurrency(Math.round(results.beneficeAvantImpot))}
            variant={results.beneficeAvantImpot >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label="Impôt"
            value={formatCurrency(Math.round(results.impot))}
            variant="red"
          />
          <ResultCard
            label="Bénéfice net après impôt"
            value={formatCurrency(Math.round(results.beneficeNet))}
            variant={results.beneficeNet >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label="Marge nette"
            value={formatPercent(results.margeNette)}
            variant={results.margeNette >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label="Coût prod./BTC (all-in)"
            value={formatCurrency(Math.round(results.coutProductionBTC))}
          />
          <ResultCard
            label="Break-even BTC"
            value={formatCurrency(Math.round(results.coutProductionBTC))}
          />
          <ResultCard
            label="Marge/BTC"
            value={formatCurrency(Math.round(results.margeBTC))}
            variant={results.margeBTC >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label="ROI invest."
            value={results.roiMois ? `${results.roiMois} mois` : 'N/A'}
          />
        </div>
      </div>

      {/* Structure des coûts */}
      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-medium mb-4">Structure des coûts</h3>
        <CostChart costs={results.couts} totalCost={results.coutsTotaux} />
      </div>

      {/* Sensibilité au prix BTC */}
      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-medium mb-4">Sensibilité au prix BTC</h3>
        <SensitivityTable params={params} results={results} />
      </div>
    </div>
  )
}

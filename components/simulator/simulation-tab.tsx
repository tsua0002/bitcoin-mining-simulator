'use client'

import { ParameterSlider } from './parameter-slider'
import { ResultCard } from './result-card'
import { CostChart } from './cost-chart'
import { SensitivityTable } from './sensitivity-table'
import { Button } from '@/components/ui/button'
import type { SimulatorParams, SimulatorResults } from '@/lib/mining-calculator'
import {
  formatNumber,
  formatCurrency,
  formatPercent,
  JOURS_PAR_PERIODE,
} from '@/lib/mining-calculator'
import { translations, type Language } from '@/lib/translations'
import { applyScenario, type ScenarioType } from '@/lib/scenario-data'

interface SimulationTabProps {
  params: SimulatorParams
  results: SimulatorResults
  onParamChange: <K extends keyof SimulatorParams>(key: K, value: SimulatorParams[K]) => void
  language: Language
}

export function SimulationTab({ params, results, onParamChange, language }: SimulationTabProps) {
  const t = translations[language]

  const handleScenarioChange = (scenario: ScenarioType) => {
    const newParams = applyScenario(params, scenario)
    Object.entries(newParams).forEach(([key, value]) => {
      onParamChange(key as keyof SimulatorParams, value)
    })
  }

  return (
    <div className="space-y-6">
      {/* Scenario Selector */}
      <section className="bg-secondary/30 rounded-xl p-4 border border-border/50">
        <h3 className="text-sm font-medium mb-3">{t.scenario}</h3>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleScenarioChange('low')}
            className="text-xs"
          >
            {t.scenarioLow}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleScenarioChange('medium')}
            className="text-xs"
          >
            {t.scenarioMedium}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleScenarioChange('high')}
            className="text-xs"
          >
            {t.scenarioHigh}
          </Button>
        </div>
        <p className="text-[11px] text-muted-foreground mt-2">
          {language === 'fr'
            ? 'Appliquez les valeurs basses/médianes/hautes du tableau 2025-2026 (Prix BTC, hashrate réseau, électricité, croissance hashrate, fees, uptime)'
            : 'Apply low/median/high values from 2025-2026 data table (BTC price, network hashrate, electricity, hashrate growth, fees, uptime)'}
        </p>
      </section>

      {/* Paramètres ferme */}
      <section>
        <h3 className="text-sm font-medium mb-3">{t.farmParameters}</h3>
        <ParameterSlider
          label={t.numberOfASICs}
          value={params.nombreASICs}
          min={10}
          max={5000}
          step={10}
          onChange={(v) => onParamChange('nombreASICs', v)}
        />
        <ParameterSlider
          label={t.hashratePerMachine}
          value={params.hashrateMachine}
          min={100}
          max={500}
          step={10}
          unit="TH/s"
          onChange={(v) => onParamChange('hashrateMachine', v)}
        />
        <ParameterSlider
          label={t.wattsPerMachine}
          value={params.wattsMachine}
          min={1500}
          max={6000}
          step={50}
          unit="W"
          onChange={(v) => onParamChange('wattsMachine', v)}
        />
        <ParameterSlider
          label={t.pricePerMachine}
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
        <h3 className="text-sm font-medium mb-3">{t.market}</h3>
        <ParameterSlider
          label={t.btcPrice}
          value={params.prixBTC}
          min={20000}
          max={500000}
          step={1000}
          prefix="$"
          onChange={(v) => onParamChange('prixBTC', v)}
        />
        <ParameterSlider
          label={t.networkHashrate}
          value={params.hashrateReseau}
          min={300}
          max={2000}
          step={10}
          unit="EH/s"
          onChange={(v) => onParamChange('hashrateReseau', v)}
        />
        <ParameterSlider
          label={t.hashrateGrowth}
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
        <h3 className="text-sm font-medium mb-3">{t.operationalCosts}</h3>
        <ParameterSlider
          label={t.electricity}
          value={params.electricite}
          min={0.02}
          max={0.2}
          step={0.005}
          prefix="$"
          decimals={3}
          onChange={(v) => onParamChange('electricite', v)}
        />
        <ParameterSlider
          label={t.electricityInflation}
          value={params.inflationElec}
          min={0}
          max={15}
          step={1}
          unit="%"
          onChange={(v) => onParamChange('inflationElec', v)}
        />
        <ParameterSlider
          label={t.cooling}
          value={params.refroidissement}
          min={10}
          max={35}
          step={1}
          unit="%"
          onChange={(v) => onParamChange('refroidissement', v)}
        />
        <ParameterSlider
          label={t.infraPerMachine}
          value={params.infraMachineMois}
          min={10}
          max={100}
          step={5}
          prefix="$"
          onChange={(v) => onParamChange('infraMachineMois', v)}
        />
        <ParameterSlider
          label={t.maintenancePerMachine}
          value={params.maintenanceMachineMois}
          min={5}
          max={40}
          step={1}
          prefix="$"
          onChange={(v) => onParamChange('maintenanceMachineMois', v)}
        />
        <ParameterSlider
          label={t.miscPerMachine}
          value={params.diversMachineMois}
          min={0}
          max={30}
          step={1}
          prefix="$"
          onChange={(v) => onParamChange('diversMachineMois', v)}
        />
        <ParameterSlider
          label={t.poolFee}
          value={params.poolFee}
          min={0}
          max={5}
          step={0.5}
          unit="%"
          onChange={(v) => onParamChange('poolFee', v)}
        />
        <ParameterSlider
          label={t.avgFeesPerBlock}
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
        <h3 className="text-sm font-medium mb-3">{t.financialVariables}</h3>
        <ParameterSlider
          label={t.hwDepreciation}
          value={params.amortissementHW}
          min={12}
          max={48}
          step={6}
          unit="mois"
          onChange={(v) => onParamChange('amortissementHW', v)}
        />
        <ParameterSlider
          label={t.capexInfra}
          value={params.capexInfra}
          min={0}
          max={500000}
          step={5000}
          prefix="$"
          onChange={(v) => onParamChange('capexInfra', v)}
        />
        <ParameterSlider
          label={t.capexDepreciation}
          value={params.amortCapex}
          min={12}
          max={60}
          step={6}
          unit="mois"
          onChange={(v) => onParamChange('amortCapex', v)}
        />
        <ParameterSlider
          label={t.costOfCapital}
          value={params.coutCapital}
          min={0}
          max={20}
          step={1}
          unit="%"
          onChange={(v) => onParamChange('coutCapital', v)}
        />
        <ParameterSlider
          label={t.taxRate}
          value={params.tauxImposition}
          min={0}
          max={40}
          step={1}
          unit="%"
          onChange={(v) => onParamChange('tauxImposition', v)}
        />
        <ParameterSlider
          label={t.conversionSpread}
          value={params.spreadConversion}
          min={0}
          max={2}
          step={0.1}
          unit="%"
          decimals={1}
          onChange={(v) => onParamChange('spreadConversion', v)}
        />
        <ParameterSlider
          label={t.uptime}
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
          {t.results} — {t.resultsSubtitle.replace('{days}', JOURS_PAR_PERIODE.toFixed(2))}
        </h3>
        
        <div className="flex flex-wrap gap-3 mb-3">
          <ResultCard
            label={t.networkShareStatic}
            value={results.partReseauStatique.toExponential(2)}
          />
          <ResultCard
            label={t.networkShareDiluted}
            value={results.partReseauDiluee.toExponential(2)}
          />
          <ResultCard
            label={t.btcMinedStatic}
            value={results.btcMinesStatique.toFixed(3)}
            variant="blue"
          />
          <ResultCard
            label={t.btcMinedAdjusted}
            value={results.btcMinesAjuste.toFixed(3)}
            variant="blue"
          />
        </div>

        <div className="flex flex-wrap gap-3 mb-3">
          <ResultCard
            label={t.expectedBlocks}
            value={results.blocsAttendus.toFixed(2)}
            variant="blue"
          />
          <ResultCard
            label={t.btcFees}
            value={results.feesBTC.toFixed(3)}
          />
          <ResultCard
            label={t.grossRevenue}
            value={formatCurrency(Math.round(results.revenuBrut))}
            variant="blue"
          />
          <ResultCard
            label={t.totalCosts}
            value={formatCurrency(Math.round(results.coutsTotaux))}
            variant="red"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <ResultCard
            label={t.profitBeforeTax}
            value={formatCurrency(Math.round(results.beneficeAvantImpot))}
            variant={results.beneficeAvantImpot >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label={t.tax}
            value={formatCurrency(Math.round(results.impot))}
            variant="red"
          />
          <ResultCard
            label={t.netProfit}
            value={formatCurrency(Math.round(results.beneficeNet))}
            variant={results.beneficeNet >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label={t.netMargin}
            value={formatPercent(results.margeNette)}
            variant={results.margeNette >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label={t.productionCostPerBTC}
            value={formatCurrency(Math.round(results.coutProductionBTC))}
          />
          <ResultCard
            label={t.breakEvenBTC}
            value={formatCurrency(Math.round(results.coutProductionBTC))}
          />
          <ResultCard
            label={t.marginPerBTC}
            value={formatCurrency(Math.round(results.margeBTC))}
            variant={results.margeBTC >= 0 ? 'green' : 'red'}
          />
          <ResultCard
            label={t.roiInvestment}
            value={results.roiMois ? `${results.roiMois} ${language === 'fr' ? 'mois' : 'months'}` : 'N/A'}
          />
        </div>
      </div>

      {/* Structure des coûts */}
      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-medium mb-4">{t.costStructure}</h3>
        <CostChart costs={results.couts} totalCost={results.coutsTotaux} language={language} />
      </div>

      {/* Sensibilité au prix BTC */}
      <div className="border-t border-border pt-6">
        <h3 className="text-sm font-medium mb-4">{t.btcSensitivity}</h3>
        <SensitivityTable params={params} results={results} language={language} />
      </div>
    </div>
  )
}

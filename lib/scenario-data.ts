import type { SimulatorParams } from './mining-calculator'

export type ScenarioType = 'low' | 'medium' | 'high'

export interface ScenarioPreset {
  prixBTC: number
  hashrateReseau: number
  electricite: number
  croissanceHashrate: number
  feesMoyenBloc: number
  uptime: number
}

export const scenarioPresets: Record<ScenarioType, ScenarioPreset> = {
  low: {
    prixBTC: 80000,
    hashrateReseau: 1200,
    electricite: 0.08,
    croissanceHashrate: 55,
    feesMoyenBloc: 0.03,
    uptime: 93,
  },
  medium: {
    prixBTC: 150000,
    hashrateReseau: 900,
    electricite: 0.06,
    croissanceHashrate: 40,
    feesMoyenBloc: 0.1,
    uptime: 96,
  },
  high: {
    prixBTC: 250000,
    hashrateReseau: 700,
    electricite: 0.035,
    croissanceHashrate: 25,
    feesMoyenBloc: 0.5,
    uptime: 99,
  },
}

export function applyScenario(
  currentParams: SimulatorParams,
  scenario: ScenarioType
): SimulatorParams {
  const preset = scenarioPresets[scenario]
  return {
    ...currentParams,
    prixBTC: preset.prixBTC,
    hashrateReseau: preset.hashrateReseau,
    electricite: preset.electricite,
    croissanceHashrate: preset.croissanceHashrate,
    feesMoyenBloc: preset.feesMoyenBloc,
    uptime: preset.uptime,
  }
}

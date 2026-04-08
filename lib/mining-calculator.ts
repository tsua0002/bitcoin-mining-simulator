// Types et calculs pour le simulateur de ferme mining Bitcoin

export interface SimulatorParams {
  // Paramètres ferme
  nombreASICs: number
  hashrateMachine: number // TH/s
  wattsMachine: number
  prixMachine: number

  // Marché
  prixBTC: number
  hashrateReseau: number // EH/s
  croissanceHashrate: number // %/an

  // Coûts opérationnels
  electricite: number // $/kWh
  inflationElec: number // %/an
  refroidissement: number // % élec
  infraMachineMois: number
  maintenanceMachineMois: number
  diversMachineMois: number
  poolFee: number // %
  feesMoyenBloc: number // BTC

  // Variables financières
  amortissementHW: number // mois
  capexInfra: number
  amortCapex: number // mois
  coutCapital: number // %/an
  tauxImposition: number // %
  spreadConversion: number // %
  uptime: number // %
}

export interface SimulatorResults {
  // Production
  partReseauStatique: number
  partReseauDiluee: number
  btcMinesStatique: number
  btcMinesAjuste: number
  blocsAttendus: number
  feesBTC: number
  dilutionFactor: number
  uptimeFactor: number

  // Financier
  revenuBrut: number
  coutsTotaux: number
  beneficeAvantImpot: number
  impot: number
  beneficeNet: number
  margeNette: number
  coutProductionBTC: number
  margeBTC: number
  roiMois: number | null

  // Structure coûts
  couts: CostItem[]
}

export interface CostItem {
  nom: string
  valeur: number
  couleur: string
}

export const BLOCKS_PAR_PERIODE = 52500
export const REWARD_PAR_BLOC = 3.125
export const BTC_TOTAL_PERIODE = BLOCKS_PAR_PERIODE * REWARD_PAR_BLOC // 164062.5
export const JOURS_PAR_PERIODE = (BLOCKS_PAR_PERIODE * 10) / 1440 // ~364.58
export const MOIS_PAR_PERIODE = JOURS_PAR_PERIODE / 30.44 // ~11.98

export function calculateResults(params: SimulatorParams): SimulatorResults {
  // Calcul part réseau
  const farmTH = params.nombreASICs * params.hashrateMachine
  const netTH = params.hashrateReseau * 1e6
  const shareStatic = farmTH / netTH

  // Dilution hashrate
  const G = params.croissanceHashrate / 100
  const dilution = G > 0 ? G / ((1 + G) * Math.log(1 + G)) : 1
  const shareAvg = shareStatic * dilution

  // BTC minés
  const btcStatic = shareStatic * BTC_TOTAL_PERIODE
  const btcDiluted = shareAvg * BTC_TOTAL_PERIODE
  const U = params.uptime / 100
  const btcReal = btcDiluted * U
  const blocksReal = shareAvg * BLOCKS_PAR_PERIODE * U

  // Revenus
  const feesRevBTC = blocksReal * params.feesMoyenBloc
  const totalBTC = btcReal + feesRevBTC
  const revBrut = totalBTC * params.prixBTC

  // Coûts
  const pool = params.poolFee / 100
  const avgElecRate = params.electricite * (1 + params.inflationElec / 100 / 2)
  const kwhDay = (params.nombreASICs * params.wattsMachine * 24) / 1000
  const elecP = kwhDay * JOURS_PAR_PERIODE * avgElecRate
  const coolP = elecP * (params.refroidissement / 100)
  const infraP = params.nombreASICs * params.infraMachineMois * MOIS_PAR_PERIODE
  const maintP = params.nombreASICs * params.maintenanceMachineMois * MOIS_PAR_PERIODE
  const divP = params.nombreASICs * params.diversMachineMois * MOIS_PAR_PERIODE
  const hwTot = params.nombreASICs * params.prixMachine
  const amortHW = (hwTot / params.amortissementHW) * MOIS_PAR_PERIODE
  const amortCX = (params.capexInfra / params.amortCapex) * MOIS_PAR_PERIODE
  const poolCost = revBrut * pool
  const investTotal = hwTot + params.capexInfra
  const capCost = investTotal * (params.coutCapital / 100) * (JOURS_PAR_PERIODE / 365)
  const convCost = revBrut * (params.spreadConversion / 100)

  const couts: CostItem[] = [
    { nom: 'Électricité ASICs', valeur: elecP, couleur: '#378ADD' },
    { nom: 'Refroidissement', valeur: coolP, couleur: '#1D9E75' },
    { nom: 'Infrastructure', valeur: infraP, couleur: '#D85A30' },
    { nom: 'Maintenance', valeur: maintP, couleur: '#7F77DD' },
    { nom: 'Divers/assurance', valeur: divP, couleur: '#888780' },
    { nom: 'Amort. hardware', valeur: amortHW, couleur: '#D4537E' },
    { nom: 'Amort. CAPEX infra', valeur: amortCX, couleur: '#BA7517' },
    { nom: 'Pool fees', valeur: poolCost, couleur: '#534AB7' },
    { nom: 'Coût capital', valeur: capCost, couleur: '#993C1D' },
    { nom: 'Conversion fiat', valeur: convCost, couleur: '#854F0B' },
  ]

  const totalCost = couts.reduce((s, c) => s + c.valeur, 0)
  const profitAI = revBrut - totalCost
  const tax = Math.max(0, profitAI) * (params.tauxImposition / 100)
  const profitNet = profitAI - tax
  const costPerBTC = totalCost / Math.max(0.001, btcReal)
  const margin = revBrut > 0 ? profitNet / revBrut : 0

  const roiMois = profitNet > 0 ? Math.round(investTotal / (profitNet / MOIS_PAR_PERIODE)) : null

  return {
    partReseauStatique: shareStatic,
    partReseauDiluee: shareAvg,
    btcMinesStatique: btcStatic,
    btcMinesAjuste: btcReal,
    blocsAttendus: blocksReal,
    feesBTC: feesRevBTC,
    dilutionFactor: dilution,
    uptimeFactor: U,
    revenuBrut: revBrut,
    coutsTotaux: totalCost,
    beneficeAvantImpot: profitAI,
    impot: tax,
    beneficeNet: profitNet,
    margeNette: margin,
    coutProductionBTC: costPerBTC,
    margeBTC: params.prixBTC - costPerBTC,
    roiMois,
    couts,
  }
}

// Fonction de Poisson pour probabilités de blocs
export function poisson(k: number, lambda: number): number {
  let logP = -lambda
  for (let i = 1; i <= k; i++) {
    logP += Math.log(lambda) - Math.log(i)
  }
  return Math.exp(logP)
}

// Formatage
export function formatNumber(n: number): string {
  return n.toLocaleString('fr-FR', { maximumFractionDigits: 0 })
}

export function formatCurrency(n: number): string {
  return '$' + formatNumber(n)
}

export function formatPercent(n: number): string {
  return (n * 100).toFixed(1) + '%'
}

// Valeurs par défaut
export const defaultParams: SimulatorParams = {
  nombreASICs: 1010,
  hashrateMachine: 230,
  wattsMachine: 3400,
  prixMachine: 4000,
  prixBTC: 250000,
  hashrateReseau: 900,
  croissanceHashrate: 40,
  electricite: 0.06,
  inflationElec: 5,
  refroidissement: 20,
  infraMachineMois: 50,
  maintenanceMachineMois: 15,
  diversMachineMois: 8,
  poolFee: 2,
  feesMoyenBloc: 0.1,
  amortissementHW: 24,
  capexInfra: 115000,
  amortCapex: 36,
  coutCapital: 10,
  tauxImposition: 25,
  spreadConversion: 0.5,
  uptime: 99,
}

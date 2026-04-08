export type Language = 'fr' | 'en'

export interface Translations {
  // Header
  title: string
  subtitle: string

  // Tabs
  simulation: string
  probability: string
  hiddenVariables: string
  marketData: string
  sources: string
  documentation: string

  // Sections
  farmParameters: string
  market: string
  operationalCosts: string
  financialVariables: string
  results: string
  resultsSubtitle: string
  costStructure: string
  btcSensitivity: string

  // Parameters - Farm
  numberOfASICs: string
  hashratePerMachine: string
  wattsPerMachine: string
  pricePerMachine: string

  // Parameters - Market
  btcPrice: string
  networkHashrate: string
  hashrateGrowth: string

  // Parameters - Costs
  electricity: string
  electricityInflation: string
  cooling: string
  infraPerMachine: string
  maintenancePerMachine: string
  miscPerMachine: string
  poolFee: string
  avgFeesPerBlock: string

  // Parameters - Financial
  hwDepreciation: string
  capexInfra: string
  capexDepreciation: string
  costOfCapital: string
  taxRate: string
  conversionSpread: string
  uptime: string

  // Result labels
  networkShareStatic: string
  networkShareDiluted: string
  btcMinedStatic: string
  btcMinedAdjusted: string
  expectedBlocks: string
  btcFees: string
  grossRevenue: string
  totalCosts: string
  profitBeforeTax: string
  tax: string
  netProfit: string
  netMargin: string
  productionCostPerBTC: string
  breakEvenBTC: string
  marginPerBTC: string
  roiInvestment: string

  // Scenario selector
  scenario: string
  scenarioLow: string
  scenarioMedium: string
  scenarioHigh: string

  // Footer
  footerText: string

  // Market data table
  parameter: string
  lowValue: string
  median: string
  highValue: string
  marketDataNote: string
}

export const translations: Record<Language, Translations> = {
  fr: {
    title: 'Simulateur de rentabilité — Ferme de mining Bitcoin',
    subtitle: 'Modèle financier complet pour la période post-halving 2024 (3.125 BTC/bloc)',

    simulation: 'Simulation',
    probability: 'Probabilité blocs',
    hiddenVariables: 'Variables cachées',
    marketData: 'Données 2025-2026',
    sources: 'Sources',
    documentation: 'Documentation',

    farmParameters: 'Paramètres ferme',
    market: 'Marché',
    operationalCosts: 'Coûts opérationnels',
    financialVariables: 'Variables financières',
    results: 'Résultats',
    resultsSubtitle: 'période de 52 500 blocs (~{days} jours)',
    costStructure: 'Structure des coûts',
    btcSensitivity: 'Sensibilité au prix BTC',

    numberOfASICs: 'Nombre ASICs (N)',
    hashratePerMachine: 'Hashrate/machine (TH/s)',
    wattsPerMachine: 'Watts/machine',
    pricePerMachine: 'Prix/machine ($)',

    btcPrice: 'Prix BTC ($)',
    networkHashrate: 'Hashrate réseau (EH/s)',
    hashrateGrowth: 'Croissance hashrate/an (%)',

    electricity: 'Électricité ($/kWh)',
    electricityInflation: 'Inflation élec/an (%)',
    cooling: 'Refroidissement (% élec)',
    infraPerMachine: 'Infra/machine/mois ($)',
    maintenancePerMachine: 'Maintenance/machine/mois ($)',
    miscPerMachine: 'Divers/machine/mois ($)',
    poolFee: 'Pool fee (%)',
    avgFeesPerBlock: 'Fees moyen/bloc (BTC)',

    hwDepreciation: 'Amortissement HW (mois)',
    capexInfra: 'CAPEX infra ($)',
    capexDepreciation: 'Amort CAPEX (mois)',
    costOfCapital: 'Coût capital/an (%)',
    taxRate: 'Taux imposition (%)',
    conversionSpread: 'Spread conversion (%)',
    uptime: 'Uptime (%)',

    networkShareStatic: 'Part réseau (statique)',
    networkShareDiluted: 'Part réseau (moy. diluée)',
    btcMinedStatic: 'BTC minés (statique)',
    btcMinedAdjusted: 'BTC minés (ajusté dilution+uptime)',
    expectedBlocks: 'Blocs attendus (lambda)',
    btcFees: '+ Fees BTC',
    grossRevenue: 'Revenu brut ($)',
    totalCosts: 'Coûts totaux ($)',
    profitBeforeTax: 'Bénéfice avant impôt',
    tax: 'Impôt',
    netProfit: 'Bénéfice net après impôt',
    netMargin: 'Marge nette',
    productionCostPerBTC: 'Coût prod./BTC (all-in)',
    breakEvenBTC: 'Break-even BTC',
    marginPerBTC: 'Marge/BTC',
    roiInvestment: 'ROI invest.',

    scenario: 'Scénario 2025-2026',
    scenarioLow: 'Pessimiste',
    scenarioMedium: 'Médian',
    scenarioHigh: 'Optimiste',

    footerText:
      'Simulateur basé sur le modèle financier pour ferme de mining Bitcoin — Période 3.125 BTC/bloc (post-halving 2024)',

    parameter: 'Paramètre',
    lowValue: 'Valeur basse',
    median: 'Médiane',
    highValue: 'Valeur haute',
    marketDataNote:
      'Données compilées depuis les sources listées dans l\'onglet Sources. Fourchettes indicatives, valeurs réelles variables selon juridiction et fournisseur.',
  },
  en: {
    title: 'Mining Farm Profitability Simulator — Bitcoin',
    subtitle: 'Complete financial model for post-halving 2024 period (3.125 BTC/block)',

    simulation: 'Simulation',
    probability: 'Block Probability',
    hiddenVariables: 'Hidden Variables',
    marketData: '2025-2026 Data',
    sources: 'Sources',
    documentation: 'Documentation',

    farmParameters: 'Farm Parameters',
    market: 'Market',
    operationalCosts: 'Operational Costs',
    financialVariables: 'Financial Variables',
    results: 'Results',
    resultsSubtitle: 'period of 52,500 blocks (~{days} days)',
    costStructure: 'Cost Structure',
    btcSensitivity: 'BTC Price Sensitivity',

    numberOfASICs: 'Number of ASICs (N)',
    hashratePerMachine: 'Hashrate/machine (TH/s)',
    wattsPerMachine: 'Watts/machine',
    pricePerMachine: 'Price/machine ($)',

    btcPrice: 'BTC Price ($)',
    networkHashrate: 'Network Hashrate (EH/s)',
    hashrateGrowth: 'Hashrate growth/year (%)',

    electricity: 'Electricity ($/kWh)',
    electricityInflation: 'Elec. inflation/year (%)',
    cooling: 'Cooling (% elec)',
    infraPerMachine: 'Infra/machine/month ($)',
    maintenancePerMachine: 'Maintenance/machine/month ($)',
    miscPerMachine: 'Misc/machine/month ($)',
    poolFee: 'Pool fee (%)',
    avgFeesPerBlock: 'Avg fees/block (BTC)',

    hwDepreciation: 'HW Depreciation (months)',
    capexInfra: 'CAPEX infra ($)',
    capexDepreciation: 'CAPEX Depreciation (months)',
    costOfCapital: 'Cost of capital/year (%)',
    taxRate: 'Tax rate (%)',
    conversionSpread: 'Conversion spread (%)',
    uptime: 'Uptime (%)',

    networkShareStatic: 'Network share (static)',
    networkShareDiluted: 'Network share (avg diluted)',
    btcMinedStatic: 'BTC mined (static)',
    btcMinedAdjusted: 'BTC mined (adj. dilution+uptime)',
    expectedBlocks: 'Expected blocks (lambda)',
    btcFees: '+ BTC Fees',
    grossRevenue: 'Gross revenue ($)',
    totalCosts: 'Total costs ($)',
    profitBeforeTax: 'Profit before tax',
    tax: 'Tax',
    netProfit: 'Net profit after tax',
    netMargin: 'Net margin',
    productionCostPerBTC: 'Prod. cost/BTC (all-in)',
    breakEvenBTC: 'Break-even BTC',
    marginPerBTC: 'Margin/BTC',
    roiInvestment: 'ROI investment',

    scenario: '2025-2026 Scenario',
    scenarioLow: 'Pessimistic',
    scenarioMedium: 'Median',
    scenarioHigh: 'Optimistic',

    footerText:
      'Simulator based on the financial model for Bitcoin mining farm — Period 3.125 BTC/block (post-halving 2024)',

    parameter: 'Parameter',
    lowValue: 'Low Value',
    median: 'Median',
    highValue: 'High Value',
    marketDataNote:
      'Data compiled from sources listed in Sources tab. Indicative ranges, actual values vary by jurisdiction and provider.',
  },
}

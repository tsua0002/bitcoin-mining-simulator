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
  scenarioDescription: string

  // Footer
  footerText: string

  // Probability tab
  discreteVsAverage: string
  blockReality: string
  expectedBlocksLabel: string
  expectedBTCLabel: string
  btcPerBlockLabel: string
  standardDeviationLabel: string
  p0Label: string
  p1Label: string
  p2Label: string
  p3plusLabel: string
  poissonDistribution: string
  convergenceToAverage: string
  convergenceNote: string
  advicePoolMining: string
  adviceVarianceAcceptable: string

  // Hidden variables tab
  hiddenVariablesImpact: string
  naiveVsAdjusted: string
  naiveBenefit: string
  realBenefit: string
  gap: string
  reduction: string
  adjustmentDecomposition: string
  variable: string
  impactOnRevenue: string
  impactOnCosts: string
  netEffect: string
  totalAdjustmentsRevenue: string
  totalAdjustmentsCosts: string
  taxImpact: string
  dilutionImpact: string
  downtimeImpact: string
  feesImpact: string
  electricityInflationImpact: string
  capexAmortization: string
  capitalCost: string
  conversionFiat: string
  taxation: string

  // Sources tab
  dataSources: string
  sourceDataTable: string
  sourceHeaderData: string
  sourceHeaderSource: string
  sourceHeaderURL: string
  sourceHeaderFrequency: string
  sourcesNote: string
  realtime: string
  daily: string
  weekly: string
  biweekly: string
  monthly: string
  quarterly: string
  semiannual: string
  annual: string
  variable: string

  // Documentation tab
  fullDocumentation: string
  documentationAvailable: string
  downloadDocument: string

  // Cost Chart
  costBreakdown: string
  electricity: string
  hardware: string
  infrastructure: string
  maintenance: string
  miscellaneous: string
  capex: string

  // Sensitivity table
  btcPriceSensitivity: string
  priceRange: string
  projectedProfit: string
  profitMargin: string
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

    scenario: 'Scenario 2025-2026',
    scenarioLow: 'Pessimiste',
    scenarioMedium: 'Median',
    scenarioHigh: 'Optimiste',
    scenarioDescription: 'Appliquez les valeurs basses/medianes/hautes du tableau 2025-2026 (Prix BTC, hashrate reseau, electricite, croissance hashrate, fees, uptime)',

    footerText:
      'Simulateur basé sur le modèle financier pour ferme de mining Bitcoin — Période 3.125 BTC/bloc (post-halving 2024)',

    parameter: 'Paramètre',
    lowValue: 'Valeur basse',
    median: 'Médiane',
    highValue: 'Valeur haute',
    marketDataNote:
      'Données compilées depuis les sources listées dans l\'onglet Sources. Fourchettes indicatives, valeurs réelles variables selon juridiction et fournisseur.',

    // Probability tab
    discreteVsAverage: 'Réalité discrète vs moyenne statistique',
    blockReality:
      'Quand on gagne un bloc, on reçoit exactement 3.125 BTC (+ fees). Pas la moyenne. Le chiffre moyen ne se matérialise que sur un grand nombre de blocs. Avec une petite part du réseau, on peut passer des semaines sans bloc, puis en gagner 2 d\'un coup.',
    expectedBlocksLabel: 'Lambda (blocs attendus)',
    expectedBTCLabel: 'BTC moyen attendu',
    btcPerBlockLabel: 'BTC par bloc gagné',
    standardDeviationLabel: 'Écart-type (blocs)',
    p0Label: 'P(0 bloc) = 0 BTC',
    p1Label: 'P(1 bloc) = 3.125 BTC',
    p2Label: 'P(2 blocs) = 6.250 BTC',
    p3plusLabel: 'P(≥3 blocs)',
    poissonDistribution: 'Distribution de Poisson — blocs gagnés sur la période',
    convergenceToAverage: 'Convergence vers la moyenne — horizon temporel',
    convergenceNote:
      'Nombre de périodes (×52 500 blocs) nécessaires pour que l\'écart-type relatif passe sous un seuil :',
    advicePoolMining: 'Pool mining recommandé',
    adviceVarianceAcceptable: 'Variance acceptable',

    // Hidden variables tab
    hiddenVariablesImpact: 'Impact des variables cachées sur le bénéfice',
    naiveVsAdjusted: 'Comparaison : calcul statique naïf vs calcul ajusté avec toutes les variables.',
    naiveBenefit: 'Bénéfice naïf (statique)',
    realBenefit: 'Bénéfice réel (ajusté)',
    gap: 'Écart',
    reduction: 'Réduction',
    adjustmentDecomposition: 'Décomposition des ajustements',
    variable: 'Variable',
    impactOnRevenue: 'Impact sur revenu',
    impactOnCosts: 'Impact sur coûts',
    netEffect: 'Effet net',
    totalAdjustmentsRevenue: 'Total ajustements revenu',
    totalAdjustmentsCosts: 'Total ajustements coûts',
    taxImpact: 'Impact fiscal',
    dilutionImpact: 'Dilution hashrate',
    downtimeImpact: 'Downtime',
    feesImpact: 'Transaction fees',
    electricityInflationImpact: 'Inflation élec',
    capexAmortization: 'CAPEX infra amort.',
    capitalCost: 'Coût capital',
    conversionFiat: 'Conversion fiat',
    taxation: 'Fiscalité',

    // Sources tab
    dataSources: 'Sources de données et références',
    sourceDataTable: 'Tableau des sources',
    sourceHeaderData: 'Donnée',
    sourceHeaderSource: 'Source',
    sourceHeaderURL: 'URL / accès',
    sourceHeaderFrequency: 'Fréquence MAJ',
    sourcesNote:
      'Pour maintenir les tableaux à jour : les données hashrate/difficulté/fees changent quotidiennement. Les prix hardware et élec. changent mensuellement. Configurer des alertes sur Hashrate Index + CoinGecko API + EIA pour un suivi automatisé.',
    realtime: 'Temps réel',
    daily: 'Quotidien',
    weekly: 'Hebdomadaire',
    biweekly: '~14 jours',
    monthly: 'Mensuel',
    quarterly: 'Trimestriel',
    semiannual: 'Semestriel',
    annual: 'Annuel',

    // Documentation tab
    fullDocumentation: 'Documentation complète',
    documentationAvailable: 'Modèle financier — Ferme de mining Bitcoin',
    downloadDocument: 'Télécharger le document (Markdown)',

    // Cost Chart
    costBreakdown: 'Structure des coûts',
    hardware: 'Matériel',
    infrastructure: 'Infrastructure',
    maintenance: 'Maintenance',
    miscellaneous: 'Divers',
    capex: 'CAPEX',

    // Sensitivity table
    btcPriceSensitivity: 'Sensibilité au prix BTC',
    priceRange: 'Prix BTC',
    projectedProfit: 'Bénéfice projeté',
    profitMargin: 'Marge bénéficiaire',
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
    scenarioDescription: 'Apply low/median/high values from 2025-2026 data table (BTC price, network hashrate, electricity, hashrate growth, fees, uptime)',

    footerText:
      'Simulator based on the financial model for Bitcoin mining farm — Period 3.125 BTC/block (post-halving 2024)',

    parameter: 'Parameter',
    lowValue: 'Low Value',
    median: 'Median',
    highValue: 'High Value',
    marketDataNote:
      'Data compiled from sources listed in Sources tab. Indicative ranges, actual values vary by jurisdiction and provider.',

    // Probability tab
    discreteVsAverage: 'Discrete Reality vs Statistical Average',
    blockReality:
      'When you win a block, you receive exactly 3.125 BTC (+ fees). Not the average. The average figure only materializes over a large number of blocks. With a small network share, you can go weeks without a block, then win 2 at once.',
    expectedBlocksLabel: 'Lambda (expected blocks)',
    expectedBTCLabel: 'Expected average BTC',
    btcPerBlockLabel: 'BTC per block won',
    standardDeviationLabel: 'Standard deviation (blocks)',
    p0Label: 'P(0 blocks) = 0 BTC',
    p1Label: 'P(1 block) = 3.125 BTC',
    p2Label: 'P(2 blocks) = 6.250 BTC',
    p3plusLabel: 'P(≥3 blocks)',
    poissonDistribution: 'Poisson Distribution — blocks won over period',
    convergenceToAverage: 'Convergence to Average — Time Horizon',
    convergenceNote:
      'Number of periods (×52,500 blocks) needed for relative standard deviation to fall below threshold:',
    advicePoolMining: 'Pool mining recommended',
    adviceVarianceAcceptable: 'Variance acceptable',

    // Hidden variables tab
    hiddenVariablesImpact: 'Impact of Hidden Variables on Profit',
    naiveVsAdjusted: 'Comparison: naive static calculation vs adjusted calculation with all variables.',
    naiveBenefit: 'Naive profit (static)',
    realBenefit: 'Real profit (adjusted)',
    gap: 'Gap',
    reduction: 'Reduction',
    adjustmentDecomposition: 'Adjustment Decomposition',
    variable: 'Variable',
    impactOnRevenue: 'Impact on Revenue',
    impactOnCosts: 'Impact on Costs',
    netEffect: 'Net Effect',
    totalAdjustmentsRevenue: 'Total revenue adjustments',
    totalAdjustmentsCosts: 'Total cost adjustments',
    taxImpact: 'Tax impact',
    dilutionImpact: 'Hashrate dilution',
    downtimeImpact: 'Downtime',
    feesImpact: 'Transaction fees',
    electricityInflationImpact: 'Electricity inflation',
    capexAmortization: 'CAPEX infra depreciation',
    capitalCost: 'Cost of capital',
    conversionFiat: 'Fiat conversion',
    taxation: 'Taxation',

    // Sources tab
    dataSources: 'Data Sources and References',
    sourceDataTable: 'Sources Table',
    sourceHeaderData: 'Data',
    sourceHeaderSource: 'Source',
    sourceHeaderURL: 'URL / Access',
    sourceHeaderFrequency: 'Update Frequency',
    sourcesNote:
      'To keep tables up to date: hashrate/difficulty/fees data changes daily. Hardware and electricity prices change monthly. Set up alerts on Hashrate Index + CoinGecko API + EIA for automated monitoring.',
    realtime: 'Real-time',
    daily: 'Daily',
    weekly: 'Weekly',
    biweekly: '~14 days',
    monthly: 'Monthly',
    quarterly: 'Quarterly',
    semiannual: 'Semi-annual',
    annual: 'Annual',

    // Documentation tab
    fullDocumentation: 'Full Documentation',
    documentationAvailable: 'Financial Model — Bitcoin Mining Farm',
    downloadDocument: 'Download Document (Markdown)',

    // Cost Chart
    costBreakdown: 'Cost Structure',
    hardware: 'Hardware',
    infrastructure: 'Infrastructure',
    maintenance: 'Maintenance',
    miscellaneous: 'Miscellaneous',
    capex: 'CAPEX',

    // Sensitivity table
    btcPriceSensitivity: 'BTC Price Sensitivity',
    priceRange: 'BTC Price',
    projectedProfit: 'Projected Profit',
    profitMargin: 'Profit Margin',
  },
}

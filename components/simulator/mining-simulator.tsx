'use client'

import { useState, useMemo } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SimulationTab } from './simulation-tab'
import { ProbabilityTab } from './probability-tab'
import { HiddenVariablesTab } from './hidden-variables-tab'
import { MarketDataTab } from './market-data-tab'
import { SourcesTab } from './sources-tab'
import { DocumentationTab } from './documentation-tab'
import {
  defaultParams,
  calculateResults,
  type SimulatorParams,
} from '@/lib/mining-calculator'

interface MiningSimulatorProps {
  documentationContent: string
}

export function MiningSimulator({ documentationContent }: MiningSimulatorProps) {
  const [params, setParams] = useState<SimulatorParams>(defaultParams)

  const results = useMemo(() => calculateResults(params), [params])

  const handleParamChange = <K extends keyof SimulatorParams>(
    key: K,
    value: SimulatorParams[K]
  ) => {
    setParams((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-2xl font-semibold text-foreground mb-2 text-balance">
            Simulateur de rentabilité — Ferme de mining Bitcoin
          </h1>
          <p className="text-sm text-muted-foreground">
            Modèle financier complet pour la période post-halving 2024 (3.125 BTC/bloc)
          </p>
        </header>

        {/* Main Tabs */}
        <Tabs defaultValue="simulation" className="w-full">
          <TabsList className="w-full flex-wrap h-auto gap-0 mb-6 bg-transparent p-0 border-b border-border rounded-none">
            <TabsTrigger value="simulation" className="text-xs sm:text-sm rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2">
              Simulation
            </TabsTrigger>
            <TabsTrigger value="probability" className="text-xs sm:text-sm rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2">
              Probabilité blocs
            </TabsTrigger>
            <TabsTrigger value="hidden" className="text-xs sm:text-sm rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2">
              Variables cachées
            </TabsTrigger>
            <TabsTrigger value="market" className="text-xs sm:text-sm rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2">
              Données 2025-2026
            </TabsTrigger>
            <TabsTrigger value="sources" className="text-xs sm:text-sm rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2">
              Sources
            </TabsTrigger>
            <TabsTrigger value="documentation" className="text-xs sm:text-sm rounded-none border-b-2 border-transparent data-[state=active]:border-blue-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none px-4 py-2">
              Documentation
            </TabsTrigger>
          </TabsList>

          <TabsContent value="simulation">
            <SimulationTab
              params={params}
              results={results}
              onParamChange={handleParamChange}
            />
          </TabsContent>

          <TabsContent value="probability">
            <ProbabilityTab results={results} />
          </TabsContent>

          <TabsContent value="hidden">
            <HiddenVariablesTab params={params} results={results} />
          </TabsContent>

          <TabsContent value="market">
            <MarketDataTab />
          </TabsContent>

          <TabsContent value="sources">
            <SourcesTab />
          </TabsContent>

          <TabsContent value="documentation">
            <DocumentationTab content={documentationContent} />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            Simulateur basé sur le modèle financier pour ferme de mining Bitcoin — Période 3.125
            BTC/bloc (post-halving 2024)
          </p>
        </footer>
      </div>
    </div>
  )
}

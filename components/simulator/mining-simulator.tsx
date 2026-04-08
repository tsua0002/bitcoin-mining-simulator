'use client'

import { useState, useMemo } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Github } from 'lucide-react'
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
import { translations, type Language } from '@/lib/translations'

interface MiningSimulatorProps {
  documentationContentFr: string
  documentationContentEn: string
  documentationContentZh: string
}

export function MiningSimulator({ documentationContentFr, documentationContentEn, documentationContentZh }: MiningSimulatorProps) {
  const [params, setParams] = useState<SimulatorParams>(defaultParams)
  const [language, setLanguage] = useState<Language>('fr')

  const t = translations[language]
  const results = useMemo(() => calculateResults(params), [params])
  const documentationContent = language === 'fr' ? documentationContentFr : language === 'en' ? documentationContentEn : documentationContentZh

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
        <header className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-foreground mb-2 text-balance">
              {t.title}
            </h1>
            <p className="text-sm text-muted-foreground">{t.subtitle}</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant={language === 'fr' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLanguage('fr')}
              className="text-xs"
            >
              FR
            </Button>
            <Button
              variant={language === 'en' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLanguage('en')}
              className="text-xs"
            >
              EN
            </Button>
            <Button
              variant={language === 'zh' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLanguage('zh')}
              className="text-xs"
            >
              中文
            </Button>
          </div>
        </header>

        {/* Main Tabs */}
        <Tabs defaultValue="simulation" className="w-full">
          <TabsList className="w-full flex-wrap h-auto gap-1 mb-6 bg-muted/30 p-1 rounded-xl">
            <TabsTrigger
              value="simulation"
              className="text-xs sm:text-sm rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm px-4 py-2"
            >
              {t.simulation}
            </TabsTrigger>
            <TabsTrigger
              value="probability"
              className="text-xs sm:text-sm rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm px-4 py-2"
            >
              {t.probability}
            </TabsTrigger>
            <TabsTrigger
              value="hidden"
              className="text-xs sm:text-sm rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm px-4 py-2"
            >
              {t.hiddenVariables}
            </TabsTrigger>
            <TabsTrigger
              value="market"
              className="text-xs sm:text-sm rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm px-4 py-2"
            >
              {t.marketData}
            </TabsTrigger>
            <TabsTrigger
              value="sources"
              className="text-xs sm:text-sm rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm px-4 py-2"
            >
              {t.sources}
            </TabsTrigger>
            <TabsTrigger
              value="documentation"
              className="text-xs sm:text-sm rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm px-4 py-2"
            >
              {t.documentation}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="simulation">
            <SimulationTab
              params={params}
              results={results}
              onParamChange={handleParamChange}
              language={language}
            />
          </TabsContent>

          <TabsContent value="probability">
            <ProbabilityTab results={results} language={language} />
          </TabsContent>

          <TabsContent value="hidden">
            <HiddenVariablesTab params={params} results={results} language={language} />
          </TabsContent>

          <TabsContent value="market">
            <MarketDataTab language={language} />
          </TabsContent>

          <TabsContent value="sources">
            <SourcesTab language={language} />
          </TabsContent>

          <TabsContent value="documentation">
            <DocumentationTab content={documentationContent} language={language} />
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-border text-center space-y-2">
          <p className="text-xs text-muted-foreground">{t.footerText}</p>
          <p className="text-xs">
            <a 
              href="https://github.com/tsua0002/bitcoin-mining-simulator" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="size-4" />
              <span>GitHub Repository</span>
            </a>
          </p>
        </footer>
      </div>
    </div>
  )
}

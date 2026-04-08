'use client'

import { ExternalLink } from 'lucide-react'
import { translations, type Language } from '@/lib/translations'
import { sourceItems } from '@/lib/sources-data'

export function SourcesTab({ language }: { language: Language }) {
  const t = translations[language]
  const sources = sourceItems[language]

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-sm font-medium mb-4">
          {t.dataSources}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">
                  {t.sourceHeaderData}
                </th>
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">
                  {t.sourceHeaderSource}
                </th>
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">
                  {t.sourceHeaderURL}
                </th>
                <th className="text-left py-2 px-3 font-normal text-muted-foreground">
                  {t.sourceHeaderFrequency}
                </th>
              </tr>
            </thead>
            <tbody>
              {sources.map((row, i) => (
                <tr key={i} className="border-b border-border/50">
                  <td className="py-2 px-3">{row.donnee}</td>
                  <td className="py-2 px-3">{row.source}</td>
                  <td className="py-2 px-3">
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                    >
                      {new URL(row.url).hostname.replace('www.', '')}
                      <ExternalLink className="size-3" />
                    </a>
                  </td>
                  <td className="py-2 px-3">{row.frequence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-muted-foreground mt-4 leading-relaxed">
          {t.sourcesNote}
        </p>
      </section>
    </div>
  )
}

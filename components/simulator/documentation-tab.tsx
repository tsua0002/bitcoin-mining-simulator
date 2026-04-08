'use client'

import { FileText, Download, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { translations, type Language } from '@/lib/translations'

interface DocumentationTabProps {
  content: string
  language: Language
}

export function DocumentationTab({ content, language }: DocumentationTabProps) {
  const t = translations[language]
  // Fonction pour parser le markdown simplifié
  const parseMarkdown = (md: string) => {
    const lines = md.split('\n')
    const elements: JSX.Element[] = []
    let inCodeBlock = false
    let codeContent = ''
    let codeIndex = 0

    lines.forEach((line, index) => {
      // Code blocks
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          elements.push(
            <pre
              key={`code-${codeIndex++}`}
              className="bg-muted/50 p-4 rounded-lg overflow-x-auto text-xs font-mono my-4"
            >
              <code>{codeContent.trim()}</code>
            </pre>
          )
          codeContent = ''
          inCodeBlock = false
        } else {
          inCodeBlock = true
        }
        return
      }

      if (inCodeBlock) {
        codeContent += line + '\n'
        return
      }

      // Headers
      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={index} className="text-xl font-semibold mt-8 mb-4 first:mt-0">
            {line.slice(2)}
          </h1>
        )
        return
      }
      if (line.startsWith('## ')) {
        elements.push(
          <h2 key={index} className="text-lg font-semibold mt-6 mb-3 border-b border-border pb-2">
            {line.slice(3)}
          </h2>
        )
        return
      }
      if (line.startsWith('### ')) {
        elements.push(
          <h3 key={index} className="text-base font-medium mt-4 mb-2">
            {line.slice(4)}
          </h3>
        )
        return
      }

      // Horizontal rule
      if (line.startsWith('---')) {
        elements.push(<hr key={index} className="my-6 border-border" />)
        return
      }

      // Bold text and inline code
      let formattedLine = line
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/`([^`]+)`/g, '<code class="bg-muted px-1.5 py-0.5 rounded text-sm">$1</code>')

      // Empty lines
      if (line.trim() === '') {
        elements.push(<div key={index} className="h-2" />)
        return
      }

      // Regular paragraphs
      elements.push(
        <p
          key={index}
          className="text-sm leading-relaxed mb-2"
          dangerouslySetInnerHTML={{ __html: formattedLine }}
        />
      )
    })

    return elements
  }

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'modele-financier-ferme-mining.md'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-muted rounded-lg">
            <BookOpen className="size-5 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-sm font-medium">{t.fullDocumentation}</h3>
            <p className="text-xs text-muted-foreground">
              {t.documentationAvailable}
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={handleDownload}>
          <Download className="size-4 mr-2" />
          {t.downloadDocument}
        </Button>
      </div>

      {/* Content */}
      <div className="prose prose-sm max-w-none">{parseMarkdown(content)}</div>
    </div>
  )
}

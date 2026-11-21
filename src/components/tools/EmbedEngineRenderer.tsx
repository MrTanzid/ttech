'use client'

import React from 'react'
import { ToolItem } from '@/lib/tools/types'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

import CalculatorEngine from './engines/CalculatorEngine'
import DateTimeEngine from './engines/DateTimeEngine'
import TextEngine from './engines/TextEngine'
import PdfEngine from './engines/PdfEngine'
import ImageEngine from './engines/ImageEngine'
import FileEngine from './engines/FileEngine'
import DeveloperEngine from './engines/DeveloperEngine'
import UnitEngine from './engines/UnitEngine'
import { GeneratorEngine } from './engines/GeneratorEngine'
import { SeoEngine } from './engines/SeoEngine'
import { BusinessEngine } from './engines/BusinessEngine'
import { EducationEngine } from './engines/EducationEngine'
import { EverydayEngine } from './engines/EverydayEngine'
import { SocialEngine } from './engines/SocialEngine'
import { SecurityEngine } from './engines/SecurityEngine'

export function EmbedEngineRenderer({ tool }: { tool: ToolItem }) {
  const renderEngine = () => {
    switch (tool.engine) {
      case 'calculator':
        return <CalculatorEngine tool={tool} />
      case 'datetime':
        return <DateTimeEngine tool={tool} />
      case 'text':
        return <TextEngine tool={tool} />
      case 'pdf':
        return <PdfEngine tool={tool} />
      case 'image':
        return <ImageEngine tool={tool} />
      case 'file':
        return <FileEngine tool={tool} />
      case 'developer':
        return <DeveloperEngine tool={tool} />
      case 'unit':
        return <UnitEngine tool={tool} />
      case 'generator':
        return <GeneratorEngine tool={tool} />
      case 'seo':
        return <SeoEngine tool={tool} />
      case 'business':
        return <BusinessEngine tool={tool} />
      case 'education':
        return <EducationEngine tool={tool} />
      case 'everyday':
        return <EverydayEngine tool={tool} />
      case 'social':
        return <SocialEngine tool={tool} />
      case 'security':
        return <SecurityEngine tool={tool} />
      default:
        return (
          <div className="p-8 bg-card border border-border rounded-xl text-center">
            <p className="text-muted-foreground">Interactive engine loading...</p>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between p-3 sm:p-5">
      {/* Tool Interactive Engine */}
      <div className="w-full flex-1">
        {renderEngine()}
      </div>

      {/* Powered by TTech Attribution Flywheel */}
      <footer className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs font-mono text-muted-foreground">
        <span className="truncate max-w-[200px] sm:max-w-xs">{tool.name}</span>
        <a
          href={`https://www.ttech.bond/tools/${tool.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-lime hover:underline font-medium text-[11px] sm:text-xs"
        >
          <span>Powered by TTech Tools</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </footer>
    </div>
  )
}

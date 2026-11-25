'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import { ToolItem } from '@/lib/tools/types'
import { AlertTriangle, RotateCcw } from 'lucide-react'

interface ErrorBoundaryState {
  hasError: boolean
  message: string
}

class EngineErrorBoundary extends React.Component<
  { children: React.ReactNode; toolName: string },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; toolName: string }) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.'
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="p-6 sm:p-8 bg-surface-1 border border-border rounded-2xl space-y-4 text-center"
        >
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-foreground">
              Unable to render {this.props.toolName}
            </h2>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              {this.state.message}
            </p>
          </div>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border text-xs font-medium text-foreground transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retry Tool</span>
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

function EngineSkeleton() {
  return (
    <div className="p-8 bg-surface-1 border border-border rounded-2xl animate-pulse space-y-4">
      <div className="h-5 w-48 bg-surface-2 rounded" />
      <div className="h-28 w-full bg-surface-2 rounded-xl" />
      <div className="h-10 w-36 bg-surface-2 rounded-lg" />
    </div>
  )
}

const CalculatorEngine = dynamic(() => import('./engines/CalculatorEngine'), { loading: () => <EngineSkeleton /> })
const DateTimeEngine = dynamic(() => import('./engines/DateTimeEngine'), { loading: () => <EngineSkeleton /> })
const TextEngine = dynamic(() => import('./engines/TextEngine'), { loading: () => <EngineSkeleton /> })
const PdfEngine = dynamic(() => import('./engines/PdfEngine'), { loading: () => <EngineSkeleton /> })
const ImageEngine = dynamic(() => import('./engines/ImageEngine'), { loading: () => <EngineSkeleton /> })
const FileEngine = dynamic(() => import('./engines/FileEngine'), { loading: () => <EngineSkeleton /> })
const DeveloperEngine = dynamic(() => import('./engines/DeveloperEngine'), { loading: () => <EngineSkeleton /> })
const UnitEngine = dynamic(() => import('./engines/UnitEngine'), { loading: () => <EngineSkeleton /> })
const GeneratorEngine = dynamic(() => import('./engines/GeneratorEngine').then(m => m.GeneratorEngine), { loading: () => <EngineSkeleton /> })
const SeoEngine = dynamic(() => import('./engines/SeoEngine').then(m => m.SeoEngine), { loading: () => <EngineSkeleton /> })
const BusinessEngine = dynamic(() => import('./engines/BusinessEngine').then(m => m.BusinessEngine), { loading: () => <EngineSkeleton /> })
const EducationEngine = dynamic(() => import('./engines/EducationEngine').then(m => m.EducationEngine), { loading: () => <EngineSkeleton /> })
const EverydayEngine = dynamic(() => import('./engines/EverydayEngine').then(m => m.EverydayEngine), { loading: () => <EngineSkeleton /> })
const SocialEngine = dynamic(() => import('./engines/SocialEngine').then(m => m.SocialEngine), { loading: () => <EngineSkeleton /> })
const SecurityEngine = dynamic(() => import('./engines/SecurityEngine').then(m => m.SecurityEngine), { loading: () => <EngineSkeleton /> })

export function ToolEngineLoader({ tool }: { tool: ToolItem }) {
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
          <div className="p-8 bg-surface-1 border border-border rounded-2xl text-center space-y-2">
            <p className="text-sm font-medium text-foreground">
              Workspace unavailable for &ldquo;{tool.name}&rdquo;
            </p>
            <p className="text-xs text-muted-foreground">
              The configured engine ({tool.engine}) is not registered on this route.
            </p>
          </div>
        )
    }
  }

  return (
    <EngineErrorBoundary toolName={tool.name}>
      <div className="tool-engine-host">{renderEngine()}</div>
    </EngineErrorBoundary>
  )
}

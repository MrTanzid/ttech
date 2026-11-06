'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { ToolItem } from '@/lib/tools/types'
import { getCategoryById } from '@/lib/tools/categories'
import { getRelatedTools } from '@/lib/tools/registry'
import { getAllPosts } from '@/lib/blog/posts'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { ToolCard } from '@/components/tools/ToolCard'
import { recordRecentTool } from '@/components/tools/RecentToolsTracker'

// Engine Imports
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

import { HelpCircle, Info, BookOpen, ArrowRight, ShieldCheck, Calculator, CheckCircle2 } from 'lucide-react'
import { getToolSEOData } from '@/lib/tools/seo-content'

export function ToolDispatcher({ tool }: { tool: ToolItem }) {
  useEffect(() => {
    recordRecentTool(tool.slug)
  }, [tool.slug])

  const category = getCategoryById(tool.primaryCategory)
  const relatedTools = getRelatedTools(tool, 6)
  const matchingPosts = getAllPosts().filter(p => p.relatedToolSlugs.includes(tool.slug))
  const seoData = getToolSEOData(tool)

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
          <div className="p-8 bg-surface-1 border border-border rounded-xl text-center">
            <p className="text-muted-foreground text-sm">Interactive engine loading...</p>
          </div>
        )
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 min-w-0">
      {/* Breadcrumb Navigation */}
      <div className="overflow-x-auto no-scrollbar py-0.5">
        <Breadcrumbs
          items={[
            { label: 'All Tools', href: '/tools' },
            { label: category?.name || 'Category', href: `/category/${category?.slug || 'calculators'}` },
            { label: tool.name }
          ]}
        />
      </div>

      {/* Tool Header */}
      <div className="space-y-2 pb-1">
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <Link
              href={`/category/${category.slug}`}
              className="text-xs font-mono px-2 py-0.5 rounded bg-surface-2 text-muted-foreground hover:text-foreground border border-border transition-colors"
            >
              {category.name}
            </Link>
          )}
          {tool.isFeatured && (
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface-2 text-foreground border border-border">
              Featured
            </span>
          )}
          <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5 ml-1">
            <ShieldCheck className="w-3.5 h-3.5 text-lime" /> In-browser privacy
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground break-words">
          {tool.name}
        </h1>

        <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed">
          {tool.description}
        </p>
      </div>

      {/* Main Working Tool Engine */}
      <section className="w-full min-w-0" aria-label={`Interactive ${tool.name} Workspace`}>
        <h2 className="sr-only">Interactive {tool.name} Workspace</h2>
        {renderEngine()}
      </section>

      {/* Educational & Explanatory Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
        {/* Left Column: How to Use, Guidelines, Formula */}
        <div className="lg:col-span-2 space-y-4">
          {/* How to use */}
          <section className="bg-surface-1 border border-border rounded-xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-foreground font-medium text-sm sm:text-base">
              <BookOpen className="w-4 h-4 text-muted-foreground" />
              <h2>How to use {tool.name}</h2>
            </div>
            <ol className="space-y-2 text-xs sm:text-sm text-muted-foreground list-decimal pl-5 leading-relaxed">
              <li>
                <strong className="text-foreground font-medium">Input parameters:</strong> Enter your numbers, text, or load your document into the interface.
              </li>
              <li>
                <strong className="text-foreground font-medium">Instant processing:</strong> Calculations and data transformations run in real time inside your browser.
              </li>
              <li>
                <strong className="text-foreground font-medium">Export results:</strong> Copy the output with one click or download the generated file securely.
              </li>
            </ol>
          </section>

          {/* About / Context */}
          <section className="bg-surface-1 border border-border rounded-xl p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-foreground font-medium text-sm sm:text-base">
              <Info className="w-4 h-4 text-muted-foreground" />
              <h2>About this tool</h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {tool.longDescription || tool.description}
            </p>
          </section>

          {/* Formula & Calculation Logic */}
          <section className="bg-surface-1 border border-border rounded-xl p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-foreground font-medium text-sm sm:text-base">
              <Calculator className="w-4 h-4 text-muted-foreground" />
              <h2>{seoData.formulaTitle}</h2>
            </div>
            <div className="p-3 bg-surface-2 border border-border rounded-lg font-mono text-xs text-foreground overflow-x-auto">
              <code>{seoData.formula}</code>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {seoData.methodology}
            </p>
          </section>

          {/* Frequently Asked Questions */}
          <section className="bg-surface-1 border border-border rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-foreground font-medium text-sm sm:text-base">
              <HelpCircle className="w-4 h-4 text-muted-foreground" />
              <h2>Frequently asked questions</h2>
            </div>
            <div className="space-y-3.5">
              {seoData.faqs.map((faq, i) => (
                <div key={i} className="space-y-1">
                  <h3 className="font-medium text-xs sm:text-sm text-foreground">
                    {faq.question}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Key Features, Practical Guide, Categories */}
        <div className="space-y-4">
          {/* Feature Highlights */}
          <div className="bg-surface-1 border border-border rounded-xl p-5 space-y-3">
            <h3 className="font-medium text-xs font-mono text-foreground">Tool highlights</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-foreground">Zero cloud latency</p>
                  <p className="text-[11px] text-muted-foreground">Runs on your local CPU for instant computation.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-foreground">No account required</p>
                  <p className="text-[11px] text-muted-foreground">Jump straight into work without signups or passwords.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-foreground">Export ready</p>
                  <p className="text-[11px] text-muted-foreground">Quick clipboard copy, print formatting, or file download.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Blog Tutorial / Guide */}
          {matchingPosts.length > 0 && (
            <div className="bg-surface-1 border border-border rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-foreground font-medium text-xs font-mono">
                <BookOpen className="w-4 h-4 text-muted-foreground" />
                <h3>Related guide</h3>
              </div>
              <div className="space-y-2.5">
                {matchingPosts.map(post => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="block p-3 rounded-lg bg-surface-2 hover:bg-surface-3 border border-border text-xs group transition-colors"
                  >
                    <div className="font-medium text-foreground group-hover:text-white transition-colors leading-snug flex items-center justify-between">
                      <span>{post.title}</span>
                      <span className="text-muted-foreground group-hover:text-foreground shrink-0 ml-1">↗</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1">
                      {post.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {category && (
            <div className="bg-surface-1 border border-border rounded-xl p-5 space-y-2">
              <h3 className="font-medium text-xs font-mono text-foreground">Explore more {category.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Find more utilities in {category.name.toLowerCase()}.
              </p>
              <Link
                href={`/category/${category.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground pt-1 transition-colors"
              >
                <span>Browse all {category.name} tools</span> <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* TLink Partner Recommendation */}
          <div className="bg-surface-1 border border-border rounded-xl p-5 space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
              <span className="text-xs font-mono text-muted-foreground">Ecosystem partner</span>
            </div>
            <h3 className="font-medium text-sm text-foreground">Shorten and track URLs with TLink</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Need a branded link or vector QR code? Use TLink for instant custom redirects and analytics.
            </p>
            <a
              href="https://tlink.bond"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <span>Launch TLink (Free)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Related Tools Grid */}
      {relatedTools.length > 0 && (
        <section className="pt-8 border-t border-border space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-foreground">Related tools</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Explore more utilities designed for your workflow</p>
            </div>
            {category && (
              <Link
                href={`/category/${category.slug}`}
                className="text-xs font-mono text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              >
                <span>Browse category</span> <ArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedTools.map((rt) => (
              <ToolCard key={rt.id} tool={rt} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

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
import { ShareCalculationButton } from '@/components/tools/ShareCalculationButton'
import { EmbedToolModal } from '@/components/tools/EmbedToolModal'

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

import { HelpCircle, Sparkles, BookOpen, AlertCircle, ArrowRight, ShieldCheck, Calculator, CheckCircle2 } from 'lucide-react'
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
          <div className="p-8 bg-card border border-border rounded-xl text-center">
            <p className="text-muted-foreground">Interactive engine loading...</p>
          </div>
        )
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-5 sm:space-y-8 min-w-0">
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

      {/* Tool Header (Above the fold) */}
      <div className="space-y-2.5 sm:space-y-3 pb-1 sm:pb-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <Link
                href={`/category/${category.slug}`}
                className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-secondary text-muted-foreground hover:text-foreground border border-border/60 transition-colors"
              >
                {category.name}
              </Link>
            )}
            {tool.isFeatured && (
              <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-secondary text-foreground border border-border">
                Featured
              </span>
            )}
            <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5 ml-1">
              <ShieldCheck className="w-3.5 h-3.5 text-foreground/80" /> 100% In-Browser Privacy
            </span>
          </div>

          <div className="flex items-center gap-2">
            <EmbedToolModal slug={tool.slug} toolName={tool.name} />
            <ShareCalculationButton toolName={tool.name} />
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground break-words text-balance">
          {tool.name}
        </h1>

        <p className="text-xs sm:text-base text-muted-foreground max-w-3xl leading-relaxed text-pretty">
          {tool.description}
        </p>
      </div>

      {/* Main Working Tool Engine */}
      <section className="w-full min-w-0" aria-label={`Interactive ${tool.name} Workspace`}>
        <h2 className="sr-only">Interactive {tool.name} Workspace</h2>
        {renderEngine()}
      </section>

      {/* Educational & Explanatory Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 pt-2 sm:pt-4">
        {/* Left Column: How to Use, Guidelines, Features */}
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          {/* How to use with visual step cards */}
          <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-4 sm:p-6 space-y-3 sm:space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm sm:text-base">
              <BookOpen className="w-4 h-4 text-lime" />
              <h2>How to Use {tool.name}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1">
              <div className="p-3 sm:p-3.5 rounded-xl bg-surface-2/60 border border-border/70 flex sm:flex-col items-start gap-2.5 sm:gap-3">
                <span className="w-6 h-6 rounded-full bg-lime text-black font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  1
                </span>
                <div className="space-y-0.5 sm:space-y-1">
                  <strong className="text-xs sm:text-sm text-foreground font-semibold block">Input Parameters</strong>
                  <p className="text-xs text-muted-foreground leading-relaxed">Enter values, paste text, or load files into the workspace.</p>
                </div>
              </div>
              <div className="p-3 sm:p-3.5 rounded-xl bg-surface-2/60 border border-border/70 flex sm:flex-col items-start gap-2.5 sm:gap-3">
                <span className="w-6 h-6 rounded-full bg-lime text-black font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  2
                </span>
                <div className="space-y-0.5 sm:space-y-1">
                  <strong className="text-xs sm:text-sm text-foreground font-semibold block">Instant Processing</strong>
                  <p className="text-xs text-muted-foreground leading-relaxed">Runs securely inside your browser using local client resources.</p>
                </div>
              </div>
              <div className="p-3 sm:p-3.5 rounded-xl bg-surface-2/60 border border-border/70 flex sm:flex-col items-start gap-2.5 sm:gap-3">
                <span className="w-6 h-6 rounded-full bg-lime text-black font-mono font-bold text-xs flex items-center justify-center shrink-0">
                  3
                </span>
                <div className="space-y-0.5 sm:space-y-1">
                  <strong className="text-xs sm:text-sm text-foreground font-semibold block">Export Results</strong>
                  <p className="text-xs text-muted-foreground leading-relaxed">Copy output with one click or download the generated file.</p>
                </div>
              </div>
            </div>
          </section>

          {/* About / Context */}
          <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-4 sm:p-6 space-y-2.5 sm:space-y-3 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm sm:text-base">
              <Sparkles className="w-4 h-4 text-lime" />
              <h2>About This Tool</h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {tool.longDescription || tool.description}
            </p>
          </section>

          {/* Formula & Calculation Logic */}
          <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-4 sm:p-6 space-y-3 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm sm:text-base">
              <Calculator className="w-4 h-4 text-lime" />
              <h2>{seoData.formulaTitle}</h2>
            </div>
            <div className="p-3 bg-secondary/80 border border-border rounded-lg font-mono text-xs text-foreground overflow-x-auto shadow-xs">
              <code>{seoData.formula}</code>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {seoData.methodology}
            </p>
          </section>

          {/* Worked Real-World Example */}
          {seoData.example && (
            <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-4 sm:p-6 space-y-3.5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-foreground font-semibold text-sm sm:text-base">
                  <CheckCircle2 className="w-4 h-4 text-lime" />
                  <h2>Worked Example: {seoData.example.title}</h2>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground px-2 py-0.5 rounded bg-surface-2 border border-border/60">
                  Verified Math
                </span>
              </div>
              <div className="space-y-3 pt-1">
                <div className="p-3 rounded-xl bg-surface-2/60 border border-border/70 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-medium">Input Scenario</div>
                  <p className="text-xs sm:text-sm text-foreground font-mono leading-relaxed">{seoData.example.input}</p>
                </div>
                <div className="p-3 rounded-xl bg-[#0f1f16]/30 border border-[#a7f432]/30 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#a7f432] font-semibold">Calculated Output</div>
                  <p className="text-xs sm:text-sm text-foreground font-mono font-medium leading-relaxed">{seoData.example.output}</p>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed pt-0.5">
                  {seoData.example.explanation}
                </p>
              </div>
            </section>
          )}

          {/* Frequently Asked Questions */}
          <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-4 sm:p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-semibold text-base">
              <HelpCircle className="w-4 h-4 text-lime" />
              <h2>Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4 divide-y divide-border/60 pt-1">
              {seoData.faqs.map((faq, idx) => (
                <div key={idx} className={idx === 0 ? 'space-y-1' : 'pt-3 space-y-1'}>
                  <h3 className="font-semibold text-xs sm:text-sm text-foreground">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Standards & Compliance Note */}
          {seoData.standardsNote && (
            <div className="p-3.5 rounded-xl bg-surface-2/60 border border-border/80 flex items-start gap-2.5 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-lime shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-medium text-foreground">Official Standards Reference: </span>
                <span>{seoData.standardsNote}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Key Features, Practical Guide, Categories */}
        <div className="space-y-4 sm:space-y-6">
          {/* Feature Highlights */}
          <div className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-4 sm:p-6 space-y-3 sm:space-y-4 shadow-xs">
            <h3 className="font-semibold text-sm text-foreground">Tool Highlights</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-foreground">Zero Cloud Latency</p>
                  <p className="text-[11px] text-muted-foreground">Runs on your local CPU for instant computation.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-foreground">No Account Required</p>
                  <p className="text-[11px] text-muted-foreground">Jump straight into work without annoying signups.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-foreground">Export Ready</p>
                  <p className="text-[11px] text-muted-foreground">Quick clipboard copy, print formatting, or file download.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Blog Tutorial / Guide */}
          {matchingPosts.length > 0 && (
            <div className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-4 sm:p-6 space-y-3 shadow-xs">
              <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                <BookOpen className="w-4 h-4 text-lime" />
                <h3>Related Practical Guide</h3>
              </div>
              <div className="space-y-2.5">
                {matchingPosts.map(post => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="block p-3.5 rounded-xl bg-surface-2 hover:bg-[#0f1f16]/30 border border-border/80 hover:border-[#a7f432]/40 text-xs group transition-all duration-200"
                  >
                    <div className="font-medium text-foreground group-hover:text-white transition-colors leading-snug flex items-center justify-between">
                      <span>{post.title}</span>
                      <span className="text-muted-foreground group-hover:text-[#a7f432] transition-colors shrink-0 ml-1">↗</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1">
                      {post.excerpt}
                    </p>
                    <span className="text-[11px] font-medium text-muted-foreground group-hover:text-[#a7f432] mt-2 inline-flex items-center gap-1 transition-colors">
                      Read tutorial &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {category && (
            <div className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-4 sm:p-6 space-y-2.5 sm:space-y-3 shadow-xs">
              <h3 className="font-semibold text-sm text-foreground">Explore More {category.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Find more online utilities for {category.name.toLowerCase()}.
              </p>
              <Link
                href={`/category/${category.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-[#a7f432] pt-1 transition-colors"
              >
                <span>Browse all {category.name} tools</span> <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* Embed Tool Callout (Backlink Flywheel) */}
          <EmbedToolModal slug={tool.slug} toolName={tool.name} variant="card" />

          {/* TLink Partner Recommendation */}
          <div className="bg-card border border-border rounded-xl p-4 sm:p-5 space-y-3 relative overflow-hidden group shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-muted-foreground">Free Utility Partner</span>
            </div>
            <h3 className="font-bold text-sm text-foreground">Shorten &amp; Track URLs with TLink</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Need a clean, branded link or QR code? Use TLink for instant custom redirects and analytics.
            </p>
            <a
              href="https://tlink.bond"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 shadow-xs transition-all"
            >
              <span>Launch TLink (Free)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Related Tools Grid */}
      {relatedTools.length > 0 && (
        <section className="pt-8 border-t border-border space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">Related Tools</h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Explore more utilities designed for your workflow</p>
            </div>
            {category && (
              <Link
                href={`/category/${category.slug}`}
                className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              >
                <span>Browse Category</span> <ArrowRight className="w-3 h-3" />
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

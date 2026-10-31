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

import { HelpCircle, Sparkles, BookOpen, AlertCircle, ArrowRight, ShieldCheck, Calculator, CheckCircle2 } from 'lucide-react'
import { getToolSEOData } from '@/lib/tools/seo-content'
import { Locale } from '@/lib/i18n/config'
import { getLocalizedTool, getLocalizedCategory, getLocalizedUi } from '@/lib/i18n/translations'

export function ToolDispatcher({ tool, locale = 'en' }: { tool: ToolItem; locale?: Locale }) {
  useEffect(() => {
    recordRecentTool(tool.slug)
  }, [tool.slug])

  const category = getCategoryById(tool.primaryCategory)
  const localizedTool = getLocalizedTool(tool, locale)
  const localizedCategory = category ? getLocalizedCategory(category, locale) : undefined
  const ui = getLocalizedUi(locale)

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { label: ui.allTools, href: locale === 'en' ? '/tools' : `/${locale}/tools` },
          { label: localizedCategory?.name || category?.name || 'Category', href: locale === 'en' ? `/category/${category?.slug || 'calculators'}` : `/${locale}/category/${category?.slug || 'calculators'}` },
          { label: localizedTool.name }
        ]}
      />

      {/* Tool Header (Above the fold) */}
      <div className="space-y-3 pb-2">
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <Link
              href={locale === 'en' ? `/category/${category.slug}` : `/${locale}/category/${category.slug}`}
              className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-secondary text-muted-foreground hover:text-foreground border border-border/60 transition-colors"
            >
              {localizedCategory?.name || category.name}
            </Link>
          )}
          {tool.isFeatured && (
            <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-secondary text-foreground border border-border">
              Featured
            </span>
          )}
          <span className="text-xs font-mono text-muted-foreground flex items-center gap-1.5 ml-1">
            <ShieldCheck className="w-3.5 h-3.5 text-foreground/80" /> {ui.clientSideBadge}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          {localizedTool.name}
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
          {localizedTool.description}
        </p>
      </div>

      {/* Main Working Tool Engine */}
      <section className="w-full min-w-0">
        {renderEngine()}
      </section>

      {/* Educational & Explanatory Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        {/* Left Column: How to Use, Guidelines, Features */}
        <div className="lg:col-span-2 space-y-6">
          {/* How to use */}
          <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-semibold text-base">
              <BookOpen className="w-4 h-4 text-lime" />
              <h2>{ui.howToUseTitle}: {localizedTool.name}</h2>
            </div>
            <ol className="space-y-2.5 text-xs sm:text-sm text-muted-foreground list-decimal pl-5 leading-relaxed">
              <li>
                <strong className="text-foreground font-medium">{ui.howToUseStep1Title}:</strong> {ui.howToUseStep1Desc}
              </li>
              <li>
                <strong className="text-foreground font-medium">{ui.howToUseStep2Title}:</strong> {ui.howToUseStep2Desc}
              </li>
              <li>
                <strong className="text-foreground font-medium">{ui.howToUseStep3Title}:</strong> {ui.howToUseStep3Desc}
              </li>
            </ol>
          </section>

          {/* About / Context */}
          <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-6 space-y-3 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-semibold text-base">
              <Sparkles className="w-4 h-4 text-lime" />
              <h2>{ui.aboutThisTool}</h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {localizedTool.longDescription || localizedTool.description}
            </p>
          </section>

          {/* Formula & Calculation Logic */}
          <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-6 space-y-3 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-semibold text-base">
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

          {/* Worked Example */}
          <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-semibold text-base">
              <CheckCircle2 className="w-4 h-4 text-lime" />
              <h2>{ui.workedExampleLabel}: {seoData.example.title}</h2>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 bg-secondary/40 border border-border/80 rounded-lg space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">{ui.exampleInputLabel}</span>
                <p className="font-medium text-foreground">{seoData.example.input}</p>
              </div>
              <div className="p-3 bg-secondary/40 border border-border/80 rounded-lg space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">{ui.exampleOutputLabel}</span>
                <p className="font-semibold text-foreground">{seoData.example.output}</p>
              </div>
              {seoData.example.explanation && (
                <p className="text-muted-foreground leading-relaxed pt-0.5">
                  {seoData.example.explanation}
                </p>
              )}
            </div>
          </section>

          {/* FAQ Section (People Also Ask) */}
          <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-semibold text-base">
              <HelpCircle className="w-4 h-4 text-lime" />
              <h2>{ui.faqTitle}</h2>
            </div>
            <div className="space-y-4">
              {seoData.faqs.map((faq, idx) => (
                <div key={idx} className={idx < seoData.faqs.length - 1 ? "border-b border-border/50 pb-3" : ""}>
                  <h3 className="font-medium text-sm text-foreground mb-1">{faq.question}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Limitations & Category Links */}
        <div className="space-y-6">
          <div className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-6 space-y-3 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
              <AlertCircle className="w-4 h-4 text-lime" />
              <h3>{ui.standardsTitle}</h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {seoData.standardsNote} {ui.standardsDisclaimer}
            </p>
          </div>

          {matchingPosts.length > 0 && (
            <div className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-6 space-y-3 shadow-xs">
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
            <div className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-6 space-y-3 shadow-xs">
              <h3 className="font-semibold text-sm text-foreground">{ui.exploreMoreCategory} {localizedCategory?.name || category.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Find more online utilities for {(localizedCategory?.name || category.name).toLowerCase()}.
              </p>
              <Link
                href={locale === 'en' ? `/category/${category.slug}` : `/${locale}/category/${category.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-[#a7f432] pt-1 transition-colors"
              >
                <span>{ui.browseAllCategoryTools} {localizedCategory?.name || category.name}</span> <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {/* TLink Partner Recommendation */}
          <div className="bg-card border border-border rounded-xl p-5 space-y-3 relative overflow-hidden group shadow-2xs">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-muted-foreground">{ui.sisterPlatformBadge}</span>
            </div>
            <h3 className="font-bold text-sm text-foreground">{ui.sisterPlatformTitle}</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {ui.sisterPlatformDesc}
            </p>
            <a
              href="https://tlink.bond"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 shadow-xs transition-all"
            >
              <span>{ui.sisterPlatformCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Related Tools Grid */}
      {relatedTools.length > 0 && (
        <section className="pt-8 border-t border-border space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">{ui.relatedToolsTitle}</h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{ui.relatedToolsSubtitle}</p>
            </div>
            {category && (
              <Link
                href={locale === 'en' ? `/category/${category.slug}` : `/${locale}/category/${category.slug}`}
                className="text-xs font-medium text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              >
                <span>{ui.browseCategory}</span> <ArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedTools.map((rt) => (
              <ToolCard key={rt.id} tool={rt} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

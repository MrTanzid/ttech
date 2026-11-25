import React from 'react'
import Link from 'next/link'
import { CategoryItem, ToolItem } from '@/lib/tools/types'
import { ToolSEOData } from '@/lib/tools/seo-content'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { ToolCard } from '@/components/tools/ToolCard'
import { ToolVisitRecorder } from '@/components/tools/ToolVisitRecorder'
import { ShareCalculationButton } from '@/components/tools/ShareCalculationButton'
import { EmbedToolModal } from '@/components/tools/EmbedToolModal'
import { ToolEngineLoader } from '@/components/tools/ToolEngineLoader'
import {
  HelpCircle,
  BookOpen,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Calculator,
  CheckCircle2
} from 'lucide-react'

const URL_SYNCED_CALC_SUBTYPES = new Set([
  'percentage', 'ratio', 'decimal', 'rounding', 'square-root',
  'mortgage', 'loan', 'auto-loan', 'interest', 'compound-interest',
  'savings', 'debt-payoff', 'sales-tax', 'discount', 'tip'
])

export interface MatchingBlogPostSummary {
  id: string
  slug: string
  title: string
  excerpt: string
}

interface ToolDispatcherProps {
  tool: ToolItem
  category?: CategoryItem
  seoData: ToolSEOData
  relatedTools: ToolItem[]
  matchingPosts: MatchingBlogPostSummary[]
  howToSteps: Array<{ name: string; text: string }>
}

export function ToolDispatcher({
  tool,
  category,
  seoData,
  relatedTools,
  matchingPosts,
  howToSteps
}: ToolDispatcherProps) {
  const stepCards =
    tool.howToUse && tool.howToUse.length > 0
      ? tool.howToUse.slice(0, 6).map((step, i) => ({
          name: `Step ${i + 1}`,
          text: step
        }))
      : howToSteps

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-5 sm:space-y-8 min-w-0">
      <ToolVisitRecorder slug={tool.slug} />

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
            <ShareCalculationButton
              toolName={tool.name}
              supportsStateSync={tool.engine === 'calculator' && URL_SYNCED_CALC_SUBTYPES.has(tool.subType || '')}
            />
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground break-words text-balance">
          {tool.name}
        </h1>

        <p className="aeo-answer-capsule text-xs sm:text-base text-prose-foreground max-w-3xl leading-relaxed text-pretty">
          {tool.description}
        </p>
      </div>

      {/* Main Working Tool Engine */}
      <section className="w-full min-w-0" aria-label={`Interactive ${tool.name} Workspace`}>
        <h2 className="sr-only">Interactive {tool.name} Workspace</h2>
        <ToolEngineLoader tool={tool} />
      </section>

      {tool.limitations && (
        <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/25 flex items-start gap-2.5 text-xs text-muted-foreground">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-foreground">Scope &amp; Precision Note: </span>
            <span>{tool.limitations}</span>
          </div>
        </div>
      )}

      {/* Technical Reference & Documentation (De-emphasized below active workbench) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 pt-4 border-t border-border">
        <div className="lg:col-span-2 space-y-5">
          {/* How to Use */}
          <section className="bg-surface-1 border border-border rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-foreground font-semibold text-sm sm:text-base">
              <BookOpen className="w-4 h-4 text-primary" />
              <h2>How to Use {tool.name}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {stepCards.map((step, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-lg bg-surface-2 border border-border/70 flex sm:flex-col items-start gap-2.5 sm:gap-2"
                >
                  <span className="w-6 h-6 rounded-md bg-primary text-primary-foreground font-mono font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <div className="space-y-1">
                    <strong className="text-xs sm:text-sm text-foreground font-semibold block">{step.name}</strong>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Formula, Worked Example & Overview (Progressive Disclosure) */}
          <details className="group bg-surface-1 border border-border rounded-xl p-5 sm:p-6" open>
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-sm sm:text-base font-semibold text-foreground">
              <span className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-primary" />
                <span>{seoData.formulaTitle} &amp; Worked Example</span>
              </span>
              <span className="text-xs font-mono text-muted-foreground group-open:hidden">Expand</span>
              <span className="text-xs font-mono text-muted-foreground hidden group-open:inline">Hide</span>
            </summary>

            <div className="pt-4 mt-4 border-t border-border space-y-4">
              <div className="p-3 bg-surface-2 border border-border rounded-lg font-mono text-xs text-foreground overflow-x-auto">
                <code>{seoData.formula}</code>
              </div>
              <p className="text-xs sm:text-sm text-prose-foreground leading-relaxed">
                {seoData.methodology}
              </p>
              {tool.longDescription && (
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {tool.longDescription}
                </p>
              )}

              {seoData.example && (
                <div className="pt-2 space-y-2.5">
                  <div className="text-xs font-semibold text-foreground">
                    Example: {seoData.example.title}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-surface-2 border border-border space-y-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">Input</div>
                      <p className="text-xs text-foreground font-mono leading-relaxed">{seoData.example.input}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-surface-2 border border-primary/35 space-y-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">Output</div>
                      <p className="text-xs text-foreground font-mono font-medium leading-relaxed">{seoData.example.output}</p>
                    </div>
                  </div>
                  {seoData.example.explanation && (
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {seoData.example.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>
          </details>

          {/* Frequently Asked Questions */}
          <section className="bg-surface-1 border border-border rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-foreground font-semibold text-base">
              <HelpCircle className="w-4 h-4 text-primary" />
              <h2>{tool.name} Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4 divide-y divide-border/60">
              {seoData.faqs.map((faq, idx) => (
                <div key={idx} className={idx === 0 ? 'space-y-1' : 'pt-3 space-y-1'}>
                  <h3 className="font-semibold text-xs sm:text-sm text-foreground">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-prose-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {seoData.standardsNote && (
            <div className="p-3.5 rounded-xl bg-surface-2 border border-border flex items-start gap-2.5 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="font-medium text-foreground">Reference &amp; Verification: </span>
                <span>{seoData.standardsNote}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Privacy Assurance, Related Guide, Embed */}
        <div className="space-y-5">
          <div className="bg-surface-1 border border-border rounded-xl p-5 space-y-3.5">
            <h3 className="font-semibold text-sm text-foreground">Execution Guarantees</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-foreground">Local Browser Sandbox</p>
                  <p className="text-[11px] text-muted-foreground">
                    {tool.engine === 'seo'
                      ? 'Public DNS/HTTP checks use stateless lookups; inputs are never stored.'
                      : 'Runs directly in your browser memory on your own device.'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-foreground">Zero Account or Paywall</p>
                  <p className="text-[11px] text-muted-foreground">Unlimited free runs with no daily quotas.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-foreground">Verified Methodology</p>
                  <p className="text-[11px] text-muted-foreground">
                    Built against published standards.{' '}
                    <Link href="/editorial-guidelines" className="text-primary hover:underline">
                      Read methodology
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {matchingPosts.length > 0 && (
            <div className="bg-surface-1 border border-border rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-foreground font-semibold text-sm">
                <BookOpen className="w-4 h-4 text-primary" />
                <h3>Related Practical Guide</h3>
              </div>
              <div className="space-y-2.5">
                {matchingPosts.map(post => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="workbench-card block p-3.5 rounded-lg bg-surface-2 border border-border text-xs group"
                  >
                    <div className="font-medium text-foreground group-hover:text-primary transition-colors leading-snug flex items-center justify-between gap-2">
                      <span>{post.title}</span>
                      <span className="text-muted-foreground group-hover:text-primary shrink-0">&rarr;</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1">
                      {post.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <EmbedToolModal slug={tool.slug} toolName={tool.name} variant="card" />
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

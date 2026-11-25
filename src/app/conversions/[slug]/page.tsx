import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAllConversions, getConversionBySlug } from '@/lib/conversions/data'
import { getTotalToolCount } from '@/lib/tools/registry'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import {
  Calculator, ArrowRight, Lightbulb, CheckCircle2,
  HelpCircle, Wrench, ArrowLeft, ArrowUpRight, Scale, Clock
} from 'lucide-react'
import { ShareCalculationButton } from '@/components/tools/ShareCalculationButton'
import { ConversionInteractiveWidget } from '@/components/conversions/ConversionInteractiveWidget'

interface ConversionPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return getAllConversions().map(c => ({
    slug: c.slug
  }))
}

export async function generateMetadata({ params }: ConversionPageProps): Promise<Metadata> {
  const item = getConversionBySlug(params.slug)
  if (!item) {
    return { title: 'Conversion Not Found | TTech' }
  }

  // Keep title strictly between 35 and 58 chars for zero SERP truncation
  const baseTitle = item.title.length > 48 ? item.title.slice(0, 48).trim() : item.title
  const titleTag = `${baseTitle} | TTech`

  // Keep meta description strictly between 70 and 150 chars
  const cleanDesc = item.answerCapsule.length <= 150 && item.answerCapsule.length >= 70
    ? item.answerCapsule
    : `${item.answerCapsule.slice(0, 142).replace(/[,; ]+\S*$/, '')}.`

  const canonicalUrl = `https://www.ttech.bond/conversions/${item.slug}`

  return {
    title: titleTag,
    description: cleanDesc,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title: `${item.title} | TTech`,
      description: cleanDesc,
      url: canonicalUrl,
      siteName: 'TTech',
      type: 'website',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: item.title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: `${item.title} | TTech`,
      description: cleanDesc,
      images: ['/opengraph-image']
    }
  }
}

export default function ConversionPage({ params }: ConversionPageProps) {
  const item = getConversionBySlug(params.slug)
  if (!item) {
    notFound()
  }

  const allConversions = getAllConversions()
  const relatedConversions = allConversions
    .filter(c => c.slug !== item.slug && c.category === item.category)
    .slice(0, 4)

  const otherConversions = allConversions
    .filter(c => c.slug !== item.slug && c.category !== item.category)
    .slice(0, 2)

  const relatedItems = [...relatedConversions, ...otherConversions].slice(0, 4)

  // Structured Data: WebApplication + FAQPage + BreadcrumbList
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': item.title,
        'url': `https://www.ttech.bond/conversions/${item.slug}`,
        'applicationCategory': 'UtilitiesApplication',
        'operatingSystem': 'All',
        'isAccessibleForFree': true,
        'description': item.answerCapsule,
        'creator': {
          '@type': 'Organization',
          'name': 'TTech',
          'url': 'https://www.ttech.bond'
        }
      },
      {
        '@type': 'FAQPage',
        'mainEntity': item.faqs.map(faq => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer
          }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://www.ttech.bond'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Conversions',
            'item': 'https://www.ttech.bond/tools'
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': item.title,
            'item': `https://www.ttech.bond/conversions/${item.slug}`
          }
        ]
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: 'All Tools', href: '/tools' },
            { label: item.category, href: `/tools/${item.parentToolSlug}` },
            { label: item.title }
          ]}
        />

        {/* Page Header */}
        <header className="space-y-3 border-b border-border pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="px-2.5 py-0.5 rounded-md bg-secondary text-foreground font-medium border border-border">
                {item.category}
              </span>
              <span className="text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3 text-lime" /> Instant Conversion
              </span>
            </div>

            <ShareCalculationButton toolName={item.title} />
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground tracking-tight leading-tight">
            {item.title}
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {item.subtitle}
          </p>
        </header>

        {/* Hero Result Banner */}
        <div className="p-6 sm:p-8 rounded-2xl bg-surface-1 border border-primary/35 space-y-4 text-center">
          <span className="text-xs uppercase tracking-widest font-mono text-lime font-semibold">
            Calculation Result
          </span>
          <div className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight font-mono">
            {item.resultHeadline}
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/tools/${item.parentToolSlug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-lime text-black font-semibold text-xs hover:bg-[#8bd917] transition-all active:scale-95 shadow-sm"
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Open Full {item.parentToolName}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Live Interactive Converter Widget */}
        <ConversionInteractiveWidget
          slug={item.slug}
          fromUnit={item.fromUnit}
          toUnit={item.toUnit}
          initialFromValue={item.fromValue}
        />

        {/* Google Position Zero Answer Capsule */}
        <div className="p-6 bg-[#0a0a0a] border border-border/80 rounded-2xl space-y-2 shadow-xs">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Lightbulb className="w-4 h-4 text-lime" />
            <span>Quick Answer</span>
          </div>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-sans">
            {item.answerCapsule}
          </p>
        </div>

        {/* Step-by-Step Mathematical Working */}
        <section className="space-y-4 pt-2">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
            <Calculator className="w-4 h-4 text-lime" />
            <span>How to Calculate {item.fromValue} {item.fromUnit} in {item.toUnit}</span>
          </h2>

          <div className="p-4 bg-secondary/80 border border-border rounded-xl font-mono text-xs text-foreground">
            <span className="text-muted-foreground block text-[11px] mb-1">Standard Formula:</span>
            <strong>{item.formula}</strong>
          </div>

          <div className="space-y-2.5">
            {item.stepByStepMath.map((step, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0a0a0a] border border-border/70 text-xs sm:text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                <span className="leading-relaxed">{step}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Semantic HTML Reference Matrix */}
        <section className="space-y-4 pt-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
              <Scale className="w-4 h-4 text-lime" />
              <span>Adjacent Conversion Table</span>
            </h2>
            <p className="text-xs text-muted-foreground">
              Reference chart comparing adjacent measurement values for fast verification.
            </p>
          </div>

          <div className="border border-border rounded-xl overflow-hidden overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-secondary text-foreground uppercase tracking-wider text-[11px] border-b border-border">
                <tr>
                  {item.tableHeaders.map((h, idx) => (
                    <th key={idx} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 bg-[#0a0a0a]">
                {item.tableRows.map((row, rIdx) => {
                  const isMatch = row.some(cell => cell.includes('Exact baseline'))
                  return (
                    <tr key={rIdx} className={isMatch ? 'bg-[#0f1f16]/60 text-lime font-bold' : 'hover:bg-secondary/40 text-foreground/90'}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-4 py-3 whitespace-nowrap">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        {item.faqs.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-border">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-lime" />
                <span>Frequently Asked Questions</span>
              </h2>
              <p className="text-xs text-muted-foreground">
                Common questions about {item.fromValue} {item.fromUnit} conversion.
              </p>
            </div>

            <div className="space-y-3">
              {item.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 bg-[#0a0a0a] border border-border/80 rounded-2xl space-y-2">
                  <h3 className="font-semibold text-sm sm:text-base text-foreground">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Conversions Grid */}
        {relatedItems.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-border">
            <h2 className="text-lg font-bold text-foreground">
              More Popular Conversions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedItems.map(rc => (
                <Link
                  key={rc.slug}
                  href={`/conversions/${rc.slug}`}
                  className="p-4 rounded-xl bg-[#0a0a0a] hover:bg-[#0f1f16]/30 border border-border/80 hover:border-[#a7f432]/40 transition-all flex items-center justify-between group"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-muted-foreground uppercase">
                      {rc.category}
                    </span>
                    <div className="font-semibold text-xs sm:text-sm text-foreground group-hover:text-lime transition-colors">
                      {rc.resultHeadline}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-lime transition-colors" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Back Link */}
        <div className="pt-6 border-t border-border flex items-center justify-between text-xs">
          <Link
            href={`/tools/${item.parentToolSlug}`}
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-lime transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {item.parentToolName}</span>
          </Link>
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-lime transition-colors"
          >
            <span>Browse all {getTotalToolCount()} online tools</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </>
  )
}

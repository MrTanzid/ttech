import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { CATEGORIES, getCategoryBySlug } from '@/lib/tools/categories'
import { getToolsByCategory } from '@/lib/tools/registry'
import { ToolCard } from '@/components/tools/ToolCard'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { ArrowRight, HelpCircle } from 'lucide-react'
import { NON_DEFAULT_LOCALES, Locale, isValidLocale, LOCALES_META, buildHreflangAlternates } from '@/lib/i18n/config'
import { getLocalizedCategory, getLocalizedUi } from '@/lib/i18n/translations'

interface LocalizedCategoryPageProps {
  params: {
    locale: string
    slug: string
  }
}

export async function generateStaticParams() {
  const params: Array<{ locale: string; slug: string }> = []
  for (const locale of NON_DEFAULT_LOCALES) {
    for (const cat of CATEGORIES) {
      params.push({
        locale,
        slug: cat.slug
      })
    }
  }
  return params
}

export async function generateMetadata({ params }: LocalizedCategoryPageProps): Promise<Metadata> {
  if (!isValidLocale(params.locale) || params.locale === 'en') {
    return { title: 'Not Found' }
  }

  const category = getCategoryBySlug(params.slug)
  if (!category) {
    return { title: 'Category Not Found' }
  }

  const locale = params.locale as Locale
  const meta = LOCALES_META[locale]
  const localizedCat = getLocalizedCategory(category, locale)
  const toolCount = getToolsByCategory(category.id).length

  const titleTag = `${localizedCat.name} - ${toolCount}+ | TTech`
  const metaDesc = `${localizedCat.description} 100% free, client-side, private online tools.`

  return {
    title: titleTag,
    description: metaDesc,
    keywords: [
      localizedCat.name,
      `${localizedCat.name} online`,
      category.slug,
      'ttech tools'
    ],
    alternates: {
      canonical: `https://ttech.bond/${locale}/category/${category.slug}`,
      languages: buildHreflangAlternates(`/category/${category.slug}`)
    },
    openGraph: {
      title: titleTag,
      description: metaDesc,
      url: `https://ttech.bond/${locale}/category/${category.slug}`,
      siteName: 'TTech',
      locale: meta.ogLocale,
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: titleTag,
      description: metaDesc
    }
  }
}

export default function LocalizedCategoryPage({ params }: LocalizedCategoryPageProps) {
  if (!isValidLocale(params.locale) || params.locale === 'en') {
    notFound()
  }

  const category = getCategoryBySlug(params.slug)
  if (!category) {
    notFound()
  }

  const locale = params.locale as Locale
  const ui = getLocalizedUi(locale)
  const localizedCat = getLocalizedCategory(category, locale)
  const tools = getToolsByCategory(category.id)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        'name': `${localizedCat.name} - TTech`,
        'description': localizedCat.description,
        'url': `https://ttech.bond/${locale}/category/${category.slug}`,
        'inLanguage': locale
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': `https://ttech.bond/${locale}`
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': ui.allTools,
            'item': `https://ttech.bond/${locale}/tools`
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': localizedCat.name,
            'item': `https://ttech.bond/${locale}/category/${category.slug}`
          }
        ]
      },
      {
        '@type': 'ItemList',
        'name': `${localizedCat.name} List`,
        'numberOfItems': tools.length,
        'itemListElement': tools.slice(0, 20).map((tool, index) => ({
          '@type': 'ListItem',
          'position': index + 1,
          'name': tool.name,
          'url': `https://ttech.bond/${locale}/tools/${tool.slug}`
        }))
      }
    ]
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: ui.allTools, href: `/${locale}/tools` },
          { label: localizedCat.name }
        ]}
      />

      {/* Category Hero */}
      <div className="relative overflow-hidden p-8 sm:p-10 rounded-2xl bg-card border border-border space-y-4 shadow-xs">
        <div className="absolute inset-0 bg-grid-subtle opacity-70 pointer-events-none [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_60%,transparent_100%)]" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-jade/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-secondary text-foreground border border-border flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
              <span>{tools.length} Tools Available</span>
            </span>
            <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-secondary text-muted-foreground border border-border/60">
              {ui.clientSideBadge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            {localizedCat.name}
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            {localizedCat.description}
          </p>
        </div>
      </div>

      {/* Tool Cards Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h2 className="text-lg font-bold text-foreground">
            {localizedCat.name} ({tools.length})
          </h2>
          <span className="text-xs font-mono text-muted-foreground">Alphabetical &amp; Popular</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} locale={locale} />
          ))}
        </div>
      </section>

      {/* Category FAQs */}
      <section className="bg-[#0a0a0a] border border-border/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-lime" />
          <h2 className="text-base font-bold text-foreground">
            {ui.faqTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="space-y-1.5">
            <h3 className="font-semibold text-xs sm:text-sm text-foreground">
              Are these tools private and secure?
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {ui.privateGuarantee}
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-xs sm:text-sm text-foreground">
              Can I use these tools on mobile devices?
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Every tool is responsive and optimized for mobile screens, tablets, laptops, and desktop computers.
            </p>
          </div>
        </div>
      </section>

      {/* Other Categories Link */}
      <div className="flex justify-between items-center pt-4 border-t border-border">
        <span className="text-xs text-muted-foreground">Looking for something else?</span>
        <Link
          href={`/${locale}/categories`}
          className="text-xs font-medium text-muted-foreground hover:text-[#a7f432] flex items-center gap-1 transition-colors"
        >
          <span>{ui.allCategoriesTitle}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}


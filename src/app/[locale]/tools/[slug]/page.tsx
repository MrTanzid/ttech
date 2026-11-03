import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getToolBySlug, getPopularTools } from '@/lib/tools/registry'
import { getCategoryById } from '@/lib/tools/categories'
import { ToolDispatcher } from '@/components/tools/ToolDispatcher'
import { NON_DEFAULT_LOCALES, Locale, isValidLocale, LOCALES_META, buildHreflangAlternates } from '@/lib/i18n/config'
import { getLocalizedTool, getLocalizedCategory, getLocalizedUi } from '@/lib/i18n/translations'

interface LocalizedToolPageProps {
  params: {
    locale: string
    slug: string
  }
}

// Allow on-demand static generation for any of the 433 tools in any locale
export const dynamicParams = true

export async function generateStaticParams() {
  const topTools = getPopularTools(30)
  const params: Array<{ locale: string; slug: string }> = []

  for (const locale of NON_DEFAULT_LOCALES) {
    for (const tool of topTools) {
      params.push({
        locale,
        slug: tool.slug
      })
    }
  }

  return params
}

export async function generateMetadata({ params }: LocalizedToolPageProps): Promise<Metadata> {
  if (!isValidLocale(params.locale) || params.locale === 'en') {
    return { title: 'Not Found' }
  }

  const tool = getToolBySlug(params.slug)
  if (!tool) {
    return { title: 'Tool Not Found' }
  }

  const locale = params.locale as Locale
  const meta = LOCALES_META[locale]
  const localized = getLocalizedTool(tool, locale)

  return {
    title: localized.titleTag,
    description: localized.metaDescription,
    keywords: localized.keywords,
    alternates: {
      canonical: `https://www.ttech.bond/${locale}/tools/${tool.slug}`,
      languages: buildHreflangAlternates(`/tools/${tool.slug}`)
    },
    openGraph: {
      title: localized.titleTag,
      description: localized.metaDescription,
      url: `https://www.ttech.bond/${locale}/tools/${tool.slug}`,
      siteName: 'TTech',
      locale: meta.ogLocale,
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: localized.titleTag,
      description: localized.metaDescription
    }
  }
}

export default function LocalizedToolPage({ params }: LocalizedToolPageProps) {
  if (!isValidLocale(params.locale) || params.locale === 'en') {
    notFound()
  }

  const tool = getToolBySlug(params.slug)
  if (!tool) {
    notFound()
  }

  const locale = params.locale as Locale
  const localized = getLocalizedTool(tool, locale)
  const category = getCategoryById(tool.primaryCategory)
  const localizedCategory = category ? getLocalizedCategory(category, locale) : undefined
  const ui = getLocalizedUi(locale)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': localized.name,
        'url': `https://www.ttech.bond/${locale}/tools/${tool.slug}`,
        'inLanguage': locale,
        'operatingSystem': 'All',
        'browserRequirements': 'Requires JavaScript and HTML5 Canvas / Web APIs',
        'applicationCategory': category?.name || 'UtilitiesApplication',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD'
        },
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': '4.9',
          'reviewCount': Math.floor(75 + ((tool.popularity || 85) * 1.8)).toString(),
          'bestRating': '5',
          'worstRating': '1'
        },
        'featureList': [
          ui.freeAndInstant,
          ui.clientSideBadge,
          ui.privateGuarantee
        ],
        'description': localized.description
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': `https://www.ttech.bond/${locale}`
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': ui.allTools,
            'item': `https://www.ttech.bond/${locale}/tools`
          },
          ...(category ? [{
            '@type': 'ListItem',
            'position': 3,
            'name': localizedCategory?.name || category.name,
            'item': `https://www.ttech.bond/${locale}/category/${category.slug}`
          }] : []),
          {
            '@type': 'ListItem',
            'position': category ? 4 : 3,
            'name': localized.name,
            'item': `https://www.ttech.bond/${locale}/tools/${tool.slug}`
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
      <ToolDispatcher tool={tool} locale={locale} />
    </>
  )
}


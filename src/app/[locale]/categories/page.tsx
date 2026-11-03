import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CATEGORIES } from '@/lib/tools/categories'
import { CategoryCard } from '@/components/tools/CategoryCard'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { Layers } from 'lucide-react'
import { NON_DEFAULT_LOCALES, Locale, isValidLocale, LOCALES_META, buildHreflangAlternates } from '@/lib/i18n/config'
import { getLocalizedUi } from '@/lib/i18n/translations'

interface LocalizedCategoriesProps {
  params: {
    locale: string
  }
}

export async function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map(locale => ({ locale }))
}

export async function generateMetadata({ params }: LocalizedCategoriesProps): Promise<Metadata> {
  if (!isValidLocale(params.locale) || params.locale === 'en') {
    return { title: 'Not Found' }
  }

  const locale = params.locale as Locale
  const meta = LOCALES_META[locale]
  const ui = getLocalizedUi(locale)

  const titles: Record<Locale, string> = {
    en: '15 Tool Categories (433+ Free Online Tools) | TTech',
    es: '15 categorías de herramientas (más de 433 herramientas gratis) | TTech',
    ja: '15のツールカテゴリー（全433種以上の無料オンライン便利ツール） | TTech',
    fr: '15 catégories d’outils (plus de 433 outils gratuits en ligne) | TTech',
    de: '15 Tool-Kategorien (über 433 kostenlose Online-Tools) | TTech',
    pt: '15 categorias de ferramentas (mais de 433 ferramentas online grátis) | TTech',
    ko: '15개 도구 카테고리 (433개 이상 무료 온라인 도구) | TTech',
    it: '15 categorie di strumenti (oltre 433 strumenti gratuiti online) | TTech'
  }

  const descriptions: Record<Locale, string> = {
    en: 'Explore 15 categories of 433 free online tools: Calculators, Date & Time, Text, PDF, Images, Developer Tools, and Business.',
    es: 'Explore 15 categorías de 433 herramientas en línea gratis: calculadoras, fecha y hora, texto, PDF, imágenes y desarrollo.',
    ja: '計算機、日時、テキスト、PDF、画像、開発者ツール、ビジネスなど15カテゴリー・433種類以上の無料ツール。ブラウザ上で安全に利用可能。',
    fr: 'Découvrez 15 catégories de 433 outils en ligne gratuits : calculatrices, date et heure, texte, PDF, images et développement.',
    de: 'Entdecken Sie 15 Kategorien von 433 kostenlosen Online-Tools: Rechner, Datum & Uhrzeit, Text, PDF, Bilder und Entwicklung.',
    pt: 'Explore 15 categorias de 433 ferramentas online gratuitas: calculadoras, data e hora, texto, PDF, imagens e desenvolvimento.',
    ko: '계산기, 날짜 및 시간, 텍스트, PDF, 이미지, 개발자 도구 등 15개 카테고리의 433개 이상 무료 온라인 도구를 살펴보세요.',
    it: 'Esplora 15 categorie di 433 strumenti online gratuiti: calcolatrici, data e ora, testo, PDF, immagini e sviluppo.'
  }

  const titleTag = titles[locale]
  const metaDesc = descriptions[locale]

  return {
    title: titleTag,
    description: metaDesc,
    alternates: {
      canonical: `https://www.ttech.bond/${locale}/categories`,
      languages: buildHreflangAlternates('/categories')
    },
    openGraph: {
      title: titleTag,
      description: metaDesc,
      url: `https://www.ttech.bond/${locale}/categories`,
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

export default function LocalizedCategoriesPage({ params }: LocalizedCategoriesProps) {
  if (!isValidLocale(params.locale) || params.locale === 'en') {
    notFound()
  }

  const locale = params.locale as Locale
  const ui = getLocalizedUi(locale)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': `${ui.allCategoriesTitle} - TTech`,
    'description': ui.categoryHubTitle,
    'url': `https://www.ttech.bond/${locale}/categories`,
    'inLanguage': locale
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: ui.categories }]} />

      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-2 border border-border text-foreground text-xs font-mono font-medium shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
          <Layers className="w-3.5 h-3.5 text-lime" />
          <span>15 {ui.categories}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
          {ui.allCategoriesTitle}
        </h1>
        <p className="text-base text-muted-foreground max-w-3xl leading-relaxed">
          {ui.categoryHubTitle}
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} locale={locale} />
        ))}
      </div>
    </div>
  )
}


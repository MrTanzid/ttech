import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { NON_DEFAULT_LOCALES, Locale, isValidLocale, LOCALES_META, buildHreflangAlternates } from '@/lib/i18n/config'
import { getLocalizedUi } from '@/lib/i18n/translations'
import { AllToolsView } from '@/components/tools/AllToolsView'

interface LocalizedToolsProps {
  params: {
    locale: string
  }
}

export async function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map(locale => ({ locale }))
}

export async function generateMetadata({ params }: LocalizedToolsProps): Promise<Metadata> {
  if (!isValidLocale(params.locale) || params.locale === 'en') {
    return { title: 'Not Found' }
  }

  const locale = params.locale as Locale
  const meta = LOCALES_META[locale]
  const ui = getLocalizedUi(locale)

  const titles: Record<Locale, string> = {
    en: 'All 433 Free Online Tools | TTech',
    es: 'Todas las 433 herramientas en línea gratis | TTech',
    ja: '全433種類の無料オンライン便利ツール一覧 | TTech',
    fr: 'Tous les 433 outils en ligne gratuits | TTech',
    de: 'Alle 433 kostenlosen Online-Tools | TTech',
    pt: 'Todas as 433 ferramentas online grátis | TTech',
    ko: '전체 433개 무료 온라인 도구 모음 | TTech',
    it: 'Tutti i 433 strumenti online gratuiti | TTech'
  }

  const descriptions: Record<Locale, string> = {
    en: 'Explore 433 free online tools for calculations, conversions, PDF editing, and development.',
    es: 'Explora 433 herramientas en línea gratis para cálculos, conversiones, PDF y desarrollo. 100% privado en tu navegador.',
    ja: '433種類の無料オンラインツール一覧。計算機、単位換算、PDF編集、画像処理、開発者ツールなどすべて登録不要で利用可能。',
    fr: 'Découvrez 433 outils en ligne gratuits pour les calculs, conversions, édition de PDF et développement.',
    de: 'Entdecken Sie 433 kostenlose Online-Tools für Berechnungen, Umrechnungen, PDF-Bearbeitung und Entwicklung.',
    pt: 'Explore 433 ferramentas online gratuitas para cálculos, conversões, edição de PDF e desenvolvimento.',
    ko: '계산기, 단위 변환기, PDF 도구, 이미지 편집기 등 433개 무료 온라인 도구를 한곳에서 살펴보세요.',
    it: 'Esplora 433 strumenti online gratuiti per calcoli, conversioni, modifica PDF e sviluppo.'
  }

  const titleTag = titles[locale]
  const metaDesc = descriptions[locale]

  return {
    title: titleTag,
    description: metaDesc,
    alternates: {
      canonical: `https://www.ttech.bond/${locale}/tools`,
      languages: buildHreflangAlternates('/tools')
    },
    openGraph: {
      title: titleTag,
      description: metaDesc,
      url: `https://www.ttech.bond/${locale}/tools`,
      siteName: 'TTech',
      locale: meta.ogLocale,
      type: 'website'
    }
  }
}

export default function LocalizedToolsPage({ params }: LocalizedToolsProps) {
  if (!isValidLocale(params.locale) || params.locale === 'en') {
    notFound()
  }

  const locale = params.locale as Locale

  return <AllToolsView locale={locale} />
}


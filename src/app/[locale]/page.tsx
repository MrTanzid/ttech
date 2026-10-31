import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { NON_DEFAULT_LOCALES, Locale, isValidLocale, LOCALES_META, buildHreflangAlternates } from '@/lib/i18n/config'
import { getLocalizedUi, CATEGORY_LOCALIZED } from '@/lib/i18n/translations'
import { getPopularTools } from '@/lib/tools/registry'
import { CATEGORIES } from '@/lib/tools/categories'
import { ToolCard } from '@/components/tools/ToolCard'
import { CategoryCard } from '@/components/tools/CategoryCard'
import { ArrowRight, Sparkles, Shield, Zap, Lock, Wrench, Layers } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface LocalizedHomeProps {
  params: {
    locale: string
  }
}

export async function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map(locale => ({ locale }))
}

export async function generateMetadata({ params }: LocalizedHomeProps): Promise<Metadata> {
  if (!isValidLocale(params.locale) || params.locale === 'en') {
    return { title: 'Not Found' }
  }

  const locale = params.locale as Locale
  const meta = LOCALES_META[locale]
  const ui = getLocalizedUi(locale)

  const titles: Record<Locale, string> = {
    en: 'TTech - Free Online Tools for Everyday Tasks',
    es: 'TTech - Herramientas en línea gratis para tareas cotidianas',
    ja: 'TTech - 日常の作業を効率化する無料オンライン便利ツール',
    fr: 'TTech - Outils en ligne gratuits pour les tâches quotidiennes',
    de: 'TTech - Kostenlose Online-Tools für alltägliche Aufgaben',
    pt: 'TTech - Ferramentas online gratuitas para tarefas do dia a dia',
    ko: 'TTech - 일상 업무를 위한 무료 온라인 도구 모음',
    it: 'TTech - Strumenti online gratuiti per le attività quotidiane'
  }

  const descriptions: Record<Locale, string> = {
    en: 'Use 433 free online tools for calculations, conversions, PDF processing, and developer tasks. 100% private in-browser execution.',
    es: 'Utilice 433 herramientas en línea gratuitas para cálculos, conversiones, edición de PDF y desarrollo. 100% privado en su navegador.',
    ja: '計算、単位換算、PDF編集、画像処理、開発者ツールなど433種類の無料オンラインツール。ブラウザ上で100%安全に処理されます。',
    fr: 'Utilisez 433 outils en ligne gratuits pour les calculs, conversions, gestion de PDF et développement. 100% privé dans votre navigateur.',
    de: 'Nutzen Sie 433 kostenlose Online-Tools für Berechnungen, Umrechnungen, PDF-Bearbeitung und Entwicklung. 100% privat im Browser.',
    pt: 'Use 433 ferramentas online gratuitas para cálculos, conversões, edição de PDF e desenvolvimento. 100% privado no seu navegador.',
    ko: '계산, 단위 변환, PDF 편집, 이미지 처리, 개발자 도구 등 433개 무료 온라인 도구. 브라우저에서 100% 안전하고 비공개로 실행됩니다.',
    it: 'Usa 433 strumenti online gratuiti per calcoli, conversioni, gestione PDF e sviluppo. Elaborazione 100% privata nel browser.'
  }

  const titleTag = titles[locale]
  const metaDesc = descriptions[locale]

  return {
    title: titleTag,
    description: metaDesc,
    alternates: {
      canonical: `https://ttech.bond/${locale}`,
      languages: buildHreflangAlternates('/')
    },
    openGraph: {
      title: titleTag,
      description: metaDesc,
      url: `https://ttech.bond/${locale}`,
      siteName: 'TTech',
      locale: meta.ogLocale,
      type: 'website'
    }
  }
}

export default function LocalizedHomePage({ params }: LocalizedHomeProps) {
  if (!isValidLocale(params.locale) || params.locale === 'en') {
    notFound()
  }

  const locale = params.locale as Locale
  const meta = LOCALES_META[locale]
  const ui = getLocalizedUi(locale)
  const popularTools = getPopularTools(8)

  return (
    <div className="space-y-16 lg:space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 border-b border-border">
        <div className="absolute inset-0 bg-grid-subtle pointer-events-none opacity-90 [mask-image:radial-gradient(ellipse_80%_65%_at_50%_25%,#000_65%,transparent_100%)]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[340px] ambient-glow pointer-events-none opacity-80 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-2/90 border border-border/80 text-foreground text-xs font-mono font-medium shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
            <Sparkles className="w-3.5 h-3.5 text-lime" />
            <span>433 {ui.allTools} • {meta.nativeName}</span>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.08]">
              {meta.flag} {ui.freeAndInstant}
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {ui.privateGuarantee}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="lg" className="rounded-xl font-semibold glow-lime">
              <Link href={`/${locale}/tools`}>
                <span>{ui.allTools}</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-xl font-medium">
              <Link href={`/${locale}/categories`}>
                <span>{ui.categories}</span>
              </Link>
            </Button>
          </div>

          {/* Privacy & Speed Pillars */}
          <div className="pt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left text-xs">
            <div className="p-4 rounded-xl bg-surface-1/60 border border-border/80 flex items-start gap-3">
              <Lock className="w-4 h-4 text-lime shrink-0 mt-0.5" />
              <div>
                <strong className="text-foreground block">{ui.clientSideBadge}</strong>
                <span className="text-muted-foreground">Files never leave your device.</span>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-surface-1/60 border border-border/80 flex items-start gap-3">
              <Zap className="w-4 h-4 text-lime shrink-0 mt-0.5" />
              <div>
                <strong className="text-foreground block">Instant In-Browser Speed</strong>
                <span className="text-muted-foreground">Zero network latency or server queue.</span>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-surface-1/60 border border-border/80 flex items-start gap-3">
              <Shield className="w-4 h-4 text-lime shrink-0 mt-0.5" />
              <div>
                <strong className="text-foreground block">No Account Required</strong>
                <span className="text-muted-foreground">100% free with unlimited usage.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Tools Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-lime" />
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">{ui.popularTools}</h2>
          </div>
          <Link
            href={`/${locale}/tools`}
            className="text-xs font-semibold text-lime hover:underline flex items-center gap-1 font-mono"
          >
            <span>{ui.allTools}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {popularTools.map(tool => (
            <ToolCard key={tool.id} tool={tool} locale={locale} />
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-lime" />
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">{ui.categories}</h2>
          </div>
          <Link
            href={`/${locale}/categories`}
            className="text-xs font-semibold text-lime hover:underline flex items-center gap-1 font-mono"
          >
            <span>{ui.allCategoriesTitle}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.slice(0, 9).map(category => (
            <CategoryCard key={category.id} category={category} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  )
}


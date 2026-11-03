export const SUPPORTED_LOCALES = [
  'en',
  'es',
  'ja',
  'fr',
  'de',
  'pt',
  'ko',
  'it'
] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export const NON_DEFAULT_LOCALES: Locale[] = [
  'es',
  'ja',
  'fr',
  'de',
  'pt',
  'ko',
  'it'
]

export interface LocaleMeta {
  code: Locale
  name: string
  nativeName: string
  flag: string
  dir: 'ltr' | 'rtl'
  ogLocale: string
}

export const LOCALES_META: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇺🇸',
    dir: 'ltr',
    ogLocale: 'en_US'
  },
  es: {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    dir: 'ltr',
    ogLocale: 'es_ES'
  },
  ja: {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    dir: 'ltr',
    ogLocale: 'ja_JP'
  },
  fr: {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    dir: 'ltr',
    ogLocale: 'fr_FR'
  },
  de: {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    dir: 'ltr',
    ogLocale: 'de_DE'
  },
  pt: {
    code: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    flag: '🇧🇷',
    dir: 'ltr',
    ogLocale: 'pt_BR'
  },
  ko: {
    code: 'ko',
    name: 'Korean',
    nativeName: '한국어',
    flag: '🇰🇷',
    dir: 'ltr',
    ogLocale: 'ko_KR'
  },
  it: {
    code: 'it',
    name: 'Italian',
    nativeName: 'Italiano',
    flag: '🇮🇹',
    dir: 'ltr',
    ogLocale: 'it_IT'
  }
}

export function isValidLocale(code: string): code is Locale {
  return SUPPORTED_LOCALES.includes(code as Locale)
}

/**
 * Builds Google & Bing compliant bidirectional hreflang alternates dictionary
 */
export function buildHreflangAlternates(pathname: string) {
  const baseUrl = 'https://www.ttech.bond'

  // Strip existing locale prefix (/es/, /ja/, etc.) to get pure unlocalized path
  const unlocalized = pathname.replace(/^\/(es|ja|fr|de|pt|ko|it)(\/|$)/, '$2') || ''
  const cleanPath = unlocalized.startsWith('/') ? unlocalized : `/${unlocalized}`
  const normalizedPath = cleanPath === '/' ? '' : cleanPath

  const languages: Record<string, string> = {
    'x-default': `${baseUrl}${normalizedPath}`,
    en: `${baseUrl}${normalizedPath}`,
    es: `${baseUrl}/es${normalizedPath}`,
    ja: `${baseUrl}/ja${normalizedPath}`,
    fr: `${baseUrl}/fr${normalizedPath}`,
    de: `${baseUrl}/de${normalizedPath}`,
    pt: `${baseUrl}/pt${normalizedPath}`,
    ko: `${baseUrl}/ko${normalizedPath}`,
    it: `${baseUrl}/it${normalizedPath}`
  }

  return languages
}

/**
 * Gets canonical URL for a specific locale and path
 */
export function getLocalizedUrl(pathname: string, locale: Locale): string {
  const baseUrl = 'https://www.ttech.bond'
  const unlocalized = pathname.replace(/^\/(es|ja|fr|de|pt|ko|it)(\/|$)/, '$2') || ''
  const cleanPath = unlocalized.startsWith('/') ? unlocalized : `/${unlocalized}`
  const normalizedPath = cleanPath === '/' ? '' : cleanPath

  if (locale === DEFAULT_LOCALE) {
    return `${baseUrl}${normalizedPath || '/'}`
  }
  return `${baseUrl}/${locale}${normalizedPath}`
}


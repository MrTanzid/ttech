import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/icon*', '/apple-icon*'],
      },
      // AI Search Engines, Answer Engines & LLM Retrieval Bots
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'OAI-SearchBot',
          'ClaudeBot',
          'Claude-Web',
          'PerplexityBot',
          'Google-Extended',
          'Applebot',
          'Applebot-Extended',
          'Meta-ExternalAgent',
          'Meta-ExternalFetcher',
          'cohere-ai',
          'Diffbot',
          'Bytespider'
        ],
        allow: '/',
        disallow: ['/api/', '/icon*', '/apple-icon*'],
      },
      // Traditional Web Search Engine Crawlers
      {
        userAgent: [
          'Googlebot',
          'Mediapartners-Google',
          'Google-Adwords-DisplayAds-Web',
          'Bingbot',
          'msnbot',
          'BingPreview',
          'adidxbot',
          'Yandex',
          'YandexBot',
          'YandexMobileBot',
          'YandexImages',
          'YandexDirect',
          'YandexMedia',
          'YandexAccessibilityBot',
          'DuckDuckBot',
          'Baiduspider',
          'Sogou web spider',
          'SeznamBot'
        ],
        allow: '/',
        disallow: ['/api/', '/icon*', '/apple-icon*'],
      }
    ],
    sitemap: 'https://www.ttech.bond/sitemap.xml',
    host: 'https://www.ttech.bond',
  }
}

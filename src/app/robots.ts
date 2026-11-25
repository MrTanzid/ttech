import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const disallowedPaths = [
    '/api/'
  ]

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowedPaths,
      },
      // AI Search Engines, Answer Engines & LLM Retrieval Bots
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'OAI-SearchBot',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-User',
          'Claude-Web',
          'PerplexityBot',
          'Google-Extended',
          'Applebot',
          'Applebot-Extended',
          'Meta-ExternalAgent',
          'Meta-ExternalFetcher',
          'cohere-ai',
          'Diffbot',
          'Bytespider',
          'Amazonbot',
          'YouBot',
          'DuckAssistBot'
        ],
        allow: '/',
        disallow: disallowedPaths,
      },
      // Traditional Web Search Engine Crawlers & Favicon Bots
      {
        userAgent: [
          'Googlebot',
          'Googlebot-Image',
          'Googlebot-Favicons',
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
        disallow: disallowedPaths,
      }
    ],
    sitemap: 'https://www.ttech.bond/sitemap.xml',
    host: 'https://www.ttech.bond',
  }
}

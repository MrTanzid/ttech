import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/layout/ThemeContext'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics'
import { ScrollToTopButton } from '@/components/blog/ScrollToTopButton'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' }
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ttech.bond'),
  title: {
    default: 'TTech - Free Online Tools for Everyday Tasks',
    template: '%s'
  },
  description: 'Use free online tools to calculate, convert, format, compress, and create. 433 fast, private tools for developers, students, freelancers, and businesses.',
  keywords: [
    'online tools',
    'free calculator',
    'pdf tools',
    'unit converter',
    'developer tools',
    'seo tools',
    'image editor',
    'free online tools',
    'utility website'
  ],
  authors: [{ name: 'TTech Team', url: 'https://www.ttech.bond' }],
  creator: 'TTech',
  publisher: 'TTech',
  alternates: {
    canonical: 'https://www.ttech.bond'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.ttech.bond',
    siteName: 'TTech',
    title: 'TTech - Free Online Tools for Everyday Tasks',
    description: '433 fast, private online tools for calculations, conversions, image editing, PDF management, and development. 100% free with client-side execution.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'TTech - Free Online Tools for Everyday Tasks',
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TTech - Free Online Tools for Everyday Tasks',
    description: 'Free, fast online tools for calculations, conversions, and document processing.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    yandex: '6fe1d833522e6702',
    other: {
      'yandex-verification': '6fe1d833522e6702',
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : {})
    }
  },
  other: {
    'google-adsense-account': 'ca-pub-5610631594838389',
    'yandex-verification': '6fe1d833522e6702',
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : {})
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Global Structured Data: Organization & WebSite with Sitelinks SearchBox
  const rootJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://www.ttech.bond/#website',
        'url': 'https://www.ttech.bond',
        'name': 'TTech',
        'description': 'Free Online Tools for Everyday Tasks',
        'publisher': {
          '@id': 'https://www.ttech.bond/#organization'
        },
        'potentialAction': {
          '@type': 'SearchAction',
          'target': {
            '@type': 'EntryPoint',
            'urlTemplate': 'https://www.ttech.bond/tools?q={search_term_string}'
          },
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'Organization',
        '@id': 'https://www.ttech.bond/#organization',
        'name': 'TTech',
        'url': 'https://www.ttech.bond',
        'logo': 'https://www.ttech.bond/icon.png',
        'description': 'Practical online toolkit offering free, private tools for everyday digital tasks.',
        'contactPoint': {
          '@type': 'ContactPoint',
          'email': 'support@ttech.bond',
          'contactType': 'customer support'
        }
      }
    ]
  }

  return (
    <html lang="en" className={`dark ${inter.variable}`} style={{ colorScheme: 'dark' }} suppressHydrationWarning>
      <head>
        <meta name="yandex-verification" content="6fe1d833522e6702" />
        {process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION && (
          <meta name="msvalidate.01" content={process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION} />
        )}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5610631594838389"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
        />
      </head>
      <body className={`${inter.className} font-sans min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-lime selection:text-black transition-colors overflow-x-hidden`}>
        <ThemeProvider>
          <GoogleAnalytics />
          <Header />
          <main className="flex-1 w-full max-w-full overflow-x-hidden">{children}</main>
          <Footer />
          <ScrollToTopButton />
        </ThemeProvider>
      </body>
    </html>
  )
}

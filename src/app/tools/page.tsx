import React from 'react'
import { Metadata } from 'next'
import { AllToolsView } from '@/components/tools/AllToolsView'

export const metadata: Metadata = {
  title: 'All 431 Free Online Tools (Calculators, Converters & PDF) | TTech',
  description: 'Explore our complete suite of 431 free client-side online tools. Instant calculations, document converters, PDF management, and developer utilities with 100% privacy.',
  keywords: [
    'all online tools',
    'free online tools',
    'free calculators',
    'pdf tools online',
    'file converters',
    'developer tools',
    'ttech tools list'
  ],
  alternates: {
    canonical: 'https://ttech.bond/tools'
  },
  openGraph: {
    title: 'All 431 Free Online Tools | TTech',
    description: 'Explore our complete suite of 431 free client-side online tools for calculations, conversions, PDF editing, and development.',
    url: 'https://ttech.bond/tools',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'All 431 Free Online Tools | TTech',
    description: 'Explore 431 free client-side online tools for calculations, conversions, PDF editing, and development.'
  }
}

export default function AllToolsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    'name': 'All 431 Free Online Tools - TTech',
    'description': 'Directory of 431 free client-side online tools across 15 categories.',
    'url': 'https://ttech.bond/tools'
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AllToolsView />
    </>
  )
}

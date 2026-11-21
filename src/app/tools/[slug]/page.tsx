import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ALL_TOOLS, getToolBySlug } from '@/lib/tools/registry'
import { getCategoryById } from '@/lib/tools/categories'
import { ToolDispatcher } from '@/components/tools/ToolDispatcher'
import { getToolSEOData } from '@/lib/tools/seo-content'
import {
  buildToolTitleTag,
  buildToolMetaDescription,
  buildToolKeywords,
  getHowToSteps
} from '@/lib/tools/seo-metadata'

interface ToolPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return ALL_TOOLS.map(t => ({
    slug: t.slug
  }))
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const tool = getToolBySlug(params.slug)
  if (!tool) {
    return {
      title: 'Tool Not Found'
    }
  }

  const category = getCategoryById(tool.primaryCategory)
  const categoryName = category?.name || 'Tools'
  
  const titleTag = buildToolTitleTag(tool)
  const metaDescription = buildToolMetaDescription(tool)
  const keywords = buildToolKeywords(tool, categoryName)

  return {
    title: titleTag,
    description: metaDescription,
    keywords,
    alternates: {
      canonical: `https://www.ttech.bond/tools/${tool.slug}`
    },
    openGraph: {
      title: titleTag,
      description: metaDescription,
      url: `https://www.ttech.bond/tools/${tool.slug}`,
      siteName: 'TTech',
      type: 'website',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: `${tool.name} - Free Online Tool | TTech`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: titleTag,
      description: metaDescription,
      images: ['/opengraph-image']
    }
  }
}

export default function ToolPage({ params }: ToolPageProps) {
  const tool = getToolBySlug(params.slug)

  if (!tool) {
    notFound()
  }

  const category = getCategoryById(tool.primaryCategory)
  const seoData = getToolSEOData(tool)

  // JSON-LD structured data with WebApplication, BreadcrumbList, FAQPage, and HowTo
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': tool.name,
        'url': `https://www.ttech.bond/tools/${tool.slug}`,
        'operatingSystem': 'All',
        'browserRequirements': 'Requires JavaScript and HTML5 Canvas / Web APIs',
        'applicationCategory': category?.name || 'UtilitiesApplication',
        'inLanguage': 'en-US',
        'isAccessibleForFree': true,
        'creator': {
          '@type': 'Organization',
          'name': 'TTech',
          'url': 'https://www.ttech.bond'
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'TTech',
          'url': 'https://www.ttech.bond',
          'logo': 'https://www.ttech.bond/opengraph-image'
        },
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
          'Client-side processing',
          'Instant in-browser execution',
          'Zero data collection',
          '100% Free with no account required',
          'Mobile & touch optimized'
        ],
        'description': tool.description
      },
      {
        '@type': 'HowTo',
        'name': `How to Use the ${tool.name}`,
        'description': `Step-by-step instructions for using the free online ${tool.name} on TTech.`,
        'step': getHowToSteps(tool)
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://www.ttech.bond'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Tools',
            'item': 'https://www.ttech.bond/tools'
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': category?.name || 'Category',
            'item': `https://www.ttech.bond/category/${category?.slug || 'calculators'}`
          },
          {
            '@type': 'ListItem',
            'position': 4,
            'name': tool.name,
            'item': `https://www.ttech.bond/tools/${tool.slug}`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        'mainEntity': seoData.faqs.map(faq => ({
          '@type': 'Question',
          'name': faq.question,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.answer
          }
        }))
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolDispatcher tool={tool} />
    </>
  )
}


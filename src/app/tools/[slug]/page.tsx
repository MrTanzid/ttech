import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ALL_TOOLS, getRelatedTools, getToolBySlug } from '@/lib/tools/registry'
import { getCategoryById } from '@/lib/tools/categories'
import { getAllPosts } from '@/lib/blog/posts'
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
    ...(tool.noindex
      ? {
          robots: {
            index: false,
            follow: true
          }
        }
      : {}),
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
  const relatedTools = getRelatedTools(tool, 6)
  const matchingPosts = getAllPosts()
    .filter(p => p.relatedToolSlugs.includes(tool.slug))
    .map(p => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt
    }))
  const howToSteps = getHowToSteps(tool).map(s => ({
    name: s.name,
    text: s.text
  }))

  // Google-compliant JSON-LD: SoftwareApplication (no synthetic AggregateRating, no deprecated HowTo) + BreadcrumbList + FAQPage
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        'name': tool.name,
        'url': `https://www.ttech.bond/tools/${tool.slug}`,
        'operatingSystem': 'Web Browser (Windows, macOS, Linux, iOS, Android)',
        'applicationCategory': category?.name || 'UtilitiesApplication',
        'inLanguage': 'en-US',
        'isAccessibleForFree': true,
        'creator': {
          '@id': 'https://www.ttech.bond/#organization'
        },
        'publisher': {
          '@id': 'https://www.ttech.bond/#organization'
        },
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD'
        },
        'featureList': [
          'Client-side browser execution',
          'Zero file uploads for local tools',
          'Free with no account required',
          'Mobile and desktop responsive'
        ],
        'speakable': {
          '@type': 'SpeakableSpecification',
          'cssSelector': ['h1', '.aeo-answer-capsule']
        },
        'description': tool.description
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
      <ToolDispatcher
        tool={tool}
        category={category}
        seoData={seoData}
        relatedTools={relatedTools}
        matchingPosts={matchingPosts}
        howToSteps={howToSteps}
      />
    </>
  )
}

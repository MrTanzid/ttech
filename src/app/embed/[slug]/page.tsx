import React from 'react'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ALL_TOOLS, getToolBySlug } from '@/lib/tools/registry'
import { EmbedEngineRenderer } from '@/components/tools/EmbedEngineRenderer'

interface EmbedPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return ALL_TOOLS.map(t => ({
    slug: t.slug
  }))
}

export async function generateMetadata({ params }: EmbedPageProps): Promise<Metadata> {
  const tool = getToolBySlug(params.slug)
  if (!tool) {
    return { title: 'Tool Not Found' }
  }

  return {
    title: `${tool.name} (Embed) | TTech`,
    description: `Embeddable widget for ${tool.name}. 100% free and private in-browser tool.`,
    robots: {
      index: false,
      follow: true
    }
  }
}

export default function EmbedToolPage({ params }: EmbedPageProps) {
  const tool = getToolBySlug(params.slug)
  if (!tool) {
    notFound()
  }

  return <EmbedEngineRenderer tool={tool} />
}

import { MetadataRoute } from 'next'
import { getTotalToolCount } from '@/lib/tools/registry'

export default function manifest(): MetadataRoute.Manifest {
  const totalTools = getTotalToolCount()
  return {
    name: 'TTech - Free Online Tools for Everyday Tasks',
    short_name: 'TTech',
    description: `${totalTools} free client-side online tools for calculations, conversions, and document operations.`,
    start_url: '/',
    display: 'standalone',
    background_color: '#09090b',
    theme_color: '#09090b',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/icon',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}


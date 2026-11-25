'use client'

import { useEffect } from 'react'

export function ToolVisitRecorder({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      const raw = localStorage.getItem('ttech_recent_tools')
      let list: string[] = raw ? JSON.parse(raw) : []
      list = [slug, ...list.filter(s => s !== slug)].slice(0, 8)
      localStorage.setItem('ttech_recent_tools', JSON.stringify(list))
    } catch {
      // Ignore localStorage errors
    }
  }, [slug])

  return null
}

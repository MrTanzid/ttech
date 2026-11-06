'use client'

import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = scrollHeight > 0 ? Math.min(100, Math.round((scrollTop / scrollHeight) * 100)) : 0
      
      setScrollProgress(progress)
      setIsVisible(scrollTop > 350)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  if (!isVisible) return null

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top of page"
      className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#0a0a0a]/90 backdrop-blur-md border border-border/80 text-foreground hover:text-[#a7f432] hover:border-[#a7f432]/50 shadow-lg hover:shadow-[0_0_24px_rgba(167,244,50,0.22)] transition-all duration-300 ease-out hover:-translate-y-1 active:scale-95 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a7f432]"
      title={`Back to top (${scrollProgress}%)`}
    >
      <div className="relative flex items-center justify-center">
        <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform duration-200" />
      </div>
    </button>
  )
}


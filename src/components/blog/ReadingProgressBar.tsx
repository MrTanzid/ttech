'use client'

import React, { useEffect, useState } from 'react'

export function ReadingProgressBar() {
  const [completion, setCompletion] = useState(0)

  useEffect(() => {
    const updateScrollCompletion = () => {
      const currentProgress = window.scrollY
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      if (scrollHeight > 0) {
        setCompletion(Number((currentProgress / scrollHeight).toFixed(3)) * 100)
      }
    }

    window.addEventListener('scroll', updateScrollCompletion, { passive: true })
    updateScrollCompletion()

    return () => {
      window.removeEventListener('scroll', updateScrollCompletion)
    }
  }, [])

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[3px] bg-transparent z-50 pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#a7f432]/80 via-[#a7f432] to-[#86efac] shadow-[0_0_10px_rgba(167,244,50,0.4)] transition-all duration-100 ease-out"
        style={{ width: `${completion}%` }}
      />
    </div>
  )
}


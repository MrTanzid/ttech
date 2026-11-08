'use client'

import React, { useState } from 'react'
import { Share2, Check, Link as LinkIcon } from 'lucide-react'

interface ShareCalculationButtonProps {
  toolName?: string
  className?: string
  variant?: 'button' | 'pill' | 'card'
}

export function ShareCalculationButton({
  toolName = 'Calculation',
  className = '',
  variant = 'pill'
}: ShareCalculationButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    if (typeof window === 'undefined') return
    try {
      const url = window.location.href
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url)
      } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea')
        textarea.value = url
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  if (variant === 'button') {
    return (
      <button
        type="button"
        onClick={handleShare}
        aria-label={`Share ${toolName} link`}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-medium transition-all duration-200 active:scale-95 ${
          copied
            ? 'bg-[#0f1f16] border border-[#a7f432]/60 text-[#a7f432] shadow-xs'
            : 'bg-secondary/70 hover:bg-secondary border border-border/80 hover:border-[#a7f432]/40 text-foreground hover:text-white shadow-2xs'
        } ${className}`}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#a7f432]" />
            <span>Link Copied!</span>
          </>
        ) : (
          <>
            <Share2 className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground" />
            <span>Share Calculation</span>
          </>
        )}
      </button>
    )
  }

  // Default 'pill' variant
  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={`Share ${toolName} calculation link`}
      title="Copy shareable link with current inputs"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all duration-200 active:scale-95 border ${
        copied
          ? 'bg-[#0f1f16] border-[#a7f432]/60 text-[#a7f432]'
          : 'bg-secondary/50 hover:bg-secondary border-border/70 hover:border-[#a7f432]/40 text-muted-foreground hover:text-foreground'
      } ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-[#a7f432]" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <LinkIcon className="w-3 h-3 text-muted-foreground" />
          <span>Share Link</span>
        </>
      )}
    </button>
  )
}

export default ShareCalculationButton


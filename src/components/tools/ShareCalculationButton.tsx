'use client'

import React, { useState } from 'react'
import { Share2, Check, Link as LinkIcon } from 'lucide-react'

interface ShareCalculationButtonProps {
  toolName?: string
  className?: string
  variant?: 'button' | 'pill' | 'card'
  supportsStateSync?: boolean
}

export function ShareCalculationButton({
  toolName = 'Calculation',
  className = '',
  variant = 'pill',
  supportsStateSync = false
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
        aria-label={`Copy ${toolName} link`}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-medium transition-colors ${
          copied
            ? 'bg-primary/15 border border-primary/50 text-primary'
            : 'bg-surface-2 hover:bg-surface-3 border border-border hover:border-primary/40 text-foreground'
        } ${className}`}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-primary" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Share2 className="w-3.5 h-3.5 text-muted-foreground" />
            <span>{supportsStateSync ? 'Share Calculation' : 'Copy Tool Link'}</span>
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
      aria-label={`Copy ${toolName} link`}
      title={supportsStateSync ? 'Copy shareable link with current inputs' : 'Copy link to this tool'}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-colors border ${
        copied
          ? 'bg-primary/15 border-primary/50 text-primary'
          : 'bg-surface-2 hover:bg-surface-3 border-border hover:border-primary/40 text-muted-foreground hover:text-foreground'
      } ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-primary" />
          <span>Link Copied</span>
        </>
      ) : (
        <>
          <LinkIcon className="w-3 h-3 text-muted-foreground" />
          <span>{supportsStateSync ? 'Share Inputs' : 'Copy Link'}</span>
        </>
      )}
    </button>
  )
}

export default ShareCalculationButton


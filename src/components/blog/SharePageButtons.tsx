'use client'

import React, { useState, useEffect } from 'react'
import { Share2, Copy, Check, MessageCircle, Twitter, Linkedin, Facebook } from 'lucide-react'

interface SharePageButtonsProps {
  url: string
  title: string
  excerpt?: string
  className?: string
  compact?: boolean
}

export function SharePageButtons({
  url,
  title,
  excerpt = '',
  className = '',
  compact = false
}: SharePageButtonsProps) {
  const [copied, setCopied] = useState(false)
  const [hasNativeShare, setHasNativeShare] = useState(false)

  useEffect(() => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      setHasNativeShare(true)
    }
  }, [])

  const handleCopyLink = async () => {
    try {
      if (typeof window !== 'undefined') {
        const fullUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`
        await navigator.clipboard.writeText(fullUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
      }
    } catch {
      // Fallback if clipboard API is restricted
      setCopied(false)
    }
  }

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title,
          text: excerpt || title,
          url: url.startsWith('http') ? url : (typeof window !== 'undefined' ? `${window.location.origin}${url}` : url)
        })
      } catch {
        // User canceled or share failed
      }
    } else {
      handleCopyLink()
    }
  }

  const encodedUrl = encodeURIComponent(url.startsWith('http') ? url : `https://www.ttech.bond${url}`)
  const encodedTitle = encodeURIComponent(title)

  const shareLinks = [
    {
      name: 'X (Twitter)',
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      hoverColor: 'hover:text-[#1DA1F2] hover:border-[#1DA1F2]/40 hover:bg-[#1DA1F2]/10'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      hoverColor: 'hover:text-[#0A66C2] hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/10'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      hoverColor: 'hover:text-[#1877F2] hover:border-[#1877F2]/40 hover:bg-[#1877F2]/10'
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      href: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
      hoverColor: 'hover:text-[#25D366] hover:border-[#25D366]/40 hover:bg-[#25D366]/10'
    }
  ]

  if (compact) {
    return (
      <div className={`flex items-center gap-1.5 ${className}`}>
        <button
          type="button"
          onClick={handleCopyLink}
          aria-label={copied ? 'Link copied' : 'Copy page link'}
          className={`px-2.5 py-1.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition-all duration-200 ${
            copied
              ? 'bg-[#0f1f16] border-[#a7f432]/60 text-[#a7f432]'
              : 'bg-secondary/60 hover:bg-secondary border-border/80 hover:border-[#a7f432]/40 text-muted-foreground hover:text-foreground'
          }`}
          title="Copy link to clipboard"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#a7f432]" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied' : 'Share'}</span>
        </button>

        {shareLinks.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${item.name}`}
              className={`p-1.5 rounded-lg border border-border/80 bg-secondary/40 text-muted-foreground transition-all duration-200 ${item.hoverColor}`}
              title={`Share on ${item.name}`}
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          )
        })}
      </div>
    )
  }

  return (
    <div className={`p-4 sm:p-5 rounded-2xl bg-[#0a0a0a] border border-border/80 space-y-3 shadow-xs ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground font-mono">
          <Share2 className="w-3.5 h-3.5 text-lime" />
          <span>Share this Guide</span>
        </div>
        {hasNativeShare && (
          <button
            type="button"
            onClick={handleNativeShare}
            className="text-xs text-muted-foreground hover:text-[#a7f432] font-mono transition-colors"
          >
            More options &rarr;
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopyLink}
          className={`px-3 py-2 rounded-xl border text-xs font-medium font-mono flex items-center gap-1.5 transition-all duration-200 active:scale-95 ${
            copied
              ? 'bg-[#0f1f16] border-[#a7f432]/60 text-[#a7f432] shadow-[0_0_12px_rgba(167,244,50,0.15)]'
              : 'bg-secondary/60 hover:bg-secondary border-border hover:border-[#a7f432]/40 text-foreground'
          }`}
          aria-label="Copy page link to clipboard"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#a7f432]" />
              <span>Link Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-muted-foreground" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        {shareLinks.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3 py-2 rounded-xl border border-border bg-secondary/40 text-xs font-medium flex items-center gap-1.5 text-muted-foreground transition-all duration-200 active:scale-95 ${item.hoverColor}`}
              aria-label={`Share on ${item.name}`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.name}</span>
            </a>
          )
        })}
      </div>
    </div>
  )
}


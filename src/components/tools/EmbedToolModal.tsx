'use client'

import React, { useState, useEffect } from 'react'
import { Code2, Check, Copy, X } from 'lucide-react'

interface EmbedToolModalProps {
  slug: string
  toolName: string
  variant?: 'button' | 'card'
}

export function EmbedToolModal({ slug, toolName, variant = 'button' }: EmbedToolModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [height, setHeight] = useState('540')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [isOpen])

  const embedCode = `<iframe src="https://www.ttech.bond/embed/${slug}" width="100%" height="${height}" frameborder="0" style="border:1px solid #262b32;border-radius:12px;overflow:hidden;"></iframe>\n<p style="font-size:11px;color:#9ba3ae;text-align:right;margin-top:4px;">Powered by <a href="https://www.ttech.bond/tools/${slug}" target="_blank" rel="noopener noreferrer" style="color:#a7f432;text-decoration:none;font-weight:500;">TTech Free Tools</a></p>`

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(embedCode)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = embedCode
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

  return (
    <>
      {variant === 'card' ? (
        <div className="bg-surface-1 border border-border rounded-xl p-5 space-y-2.5">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-primary" />
            <h3 className="text-xs font-semibold text-foreground">Embed On Your Website</h3>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Place this interactive {toolName} on your blog, documentation, or student portal. Free, lightweight, and zero tracking.
          </p>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Get embed code for ${toolName}`}
            className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-lg text-xs font-medium bg-surface-2 text-foreground hover:bg-primary hover:text-primary-foreground transition-colors border border-border cursor-pointer"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Get Free Embed Code</span>
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`Embed ${toolName} on your site`}
          title="Get embed code to place this tool on your blog or website"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-colors border bg-surface-2 hover:bg-surface-3 border-border hover:border-primary/40 text-muted-foreground hover:text-foreground"
        >
          <Code2 className="w-3.5 h-3.5 text-muted-foreground" />
          <span>Embed Tool</span>
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Embed ${toolName}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80"
          onClick={() => setIsOpen(false)}
        >
          <div
            onClick={e => e.stopPropagation()}
            className="bg-surface-1 border border-border rounded-2xl max-w-lg w-full max-h-[90dvh] overflow-y-auto overscroll-contain p-5 sm:p-6 space-y-5 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-2 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1 pr-8">
              <h3 className="text-lg font-bold text-foreground">
                Embed {toolName}
              </h3>
              <p className="text-xs text-muted-foreground">
                Copy and paste this HTML snippet to embed this free interactive tool on your website, blog, or student portal.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <label htmlFor="embed-code-output" className="text-muted-foreground">
                Widget Height:
              </label>
              <div className="flex items-center gap-1.5">
                {['450', '540', '650'].map(h => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHeight(h)}
                    className={`no-min-h px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                      height === h
                        ? 'bg-primary text-primary-foreground border-primary font-semibold'
                        : 'bg-surface-2 border-border text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {h}px
                  </button>
                ))}
              </div>
            </div>

            <textarea
              id="embed-code-output"
              readOnly
              rows={4}
              value={embedCode}
              className="w-full p-3 bg-surface-2 border border-border rounded-xl font-mono text-xs leading-relaxed text-foreground select-all focus:outline-none resize-none"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <span className="text-xs text-muted-foreground">
                Free &amp; private in-browser tool
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  copied
                    ? 'bg-surface-2 border border-primary/50 text-primary'
                    : 'bg-primary text-primary-foreground hover:bg-[#b8ff3e]'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-primary" />
                    <span>Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Embed Code</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

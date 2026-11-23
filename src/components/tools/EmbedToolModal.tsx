'use client'

import React, { useState } from 'react'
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

  const embedCode = `<iframe src="https://www.ttech.bond/embed/${slug}" width="100%" height="${height}" frameborder="0" style="border:1px solid #27272a;border-radius:12px;overflow:hidden;"></iframe>\n<p style="font-size:11px;color:#71717a;text-align:right;margin-top:4px;">Powered by <a href="https://www.ttech.bond/tools/${slug}" target="_blank" rel="noopener noreferrer" style="color:#a7f432;text-decoration:none;font-weight:500;">TTech Free Tools</a></p>`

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
        <div className="bg-[#0a0a0a] border border-border/80 hover:border-[#a7f432]/40 rounded-2xl p-4 sm:p-5 space-y-2.5 transition-all group shadow-xs">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-lime" />
            <h3 className="text-xs font-semibold text-foreground">Embed On Your Website</h3>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Place this interactive {toolName} on your blog, documentation, or student portal. Free, lightweight, and zero tracking.
          </p>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label={`Get embed code for ${toolName}`}
            className="inline-flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg text-xs font-medium bg-secondary text-foreground hover:bg-[#a7f432] hover:text-black transition-colors border border-border cursor-pointer active:scale-98"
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
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all duration-200 active:scale-95 border bg-secondary/50 hover:bg-secondary border-border/70 hover:border-[#a7f432]/40 text-muted-foreground hover:text-foreground"
        >
          <Code2 className="w-3.5 h-3.5 text-muted-foreground" />
          <span>Embed Tool</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="bg-[#0a0a0a] border border-border/80 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative animate-enter">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/70 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="space-y-1 pr-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-lime"></span>
                <h3 className="text-lg font-bold text-foreground">
                  Embed {toolName}
                </h3>
              </div>
              <p className="text-xs text-muted-foreground">
                Copy and paste this HTML snippet to embed this free interactive tool on your website, blog, or student portal.
              </p>
            </div>

            {/* Height configuration */}
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-muted-foreground">Widget Height:</span>
              <div className="flex items-center gap-1.5">
                {['450', '540', '650'].map(h => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHeight(h)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                      height === h
                        ? 'bg-[#0f1f16] border-[#a7f432]/60 text-lime'
                        : 'bg-secondary/50 border-border/70 text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {h}px
                  </button>
                ))}
              </div>
            </div>

            {/* Code snippet display */}
            <div className="relative">
              <textarea
                readOnly
                rows={4}
                value={embedCode}
                className="w-full p-3 bg-secondary/80 border border-border rounded-xl font-mono text-[11px] leading-relaxed text-foreground select-all focus:outline-hidden focus:border-lime resize-none"
              />
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="text-[11px] text-muted-foreground">
                Free &amp; private in-browser tool
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  copied
                    ? 'bg-[#0f1f16] border border-[#a7f432]/60 text-lime'
                    : 'bg-lime text-black hover:bg-[#8bd917] active:scale-95'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-lime" />
                    <span>Copied to Clipboard!</span>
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

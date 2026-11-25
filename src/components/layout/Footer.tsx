import React from 'react'
import Link from 'next/link'
import { Shield, CheckCircle } from 'lucide-react'
import { CATEGORIES } from '@/lib/tools/categories'
import { getTotalToolCount } from '@/lib/tools/registry'
import { Logo } from '@/components/brand/Logo'

const TOTAL_TOOLS = getTotalToolCount()

export default function Footer() {
  const popularCategories = CATEGORIES.slice(0, 8)
  const moreCategories = CATEGORIES.slice(8)

  return (
    <footer className="w-full border-t border-border bg-surface-1/50 text-muted-foreground text-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center group">
              <Logo size="md" showBadge={false} />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-sm">
              Free, client-side online tools for everyday calculations, conversions, and document operations. Built for engineers, students, and businesses.
            </p>
            <div className="flex flex-col gap-2 pt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-lime" />
                <span>100% Client-Side Privacy for supported tools</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-lime" />
                <span>US Standard Units &amp; Currency Formats</span>
              </div>
            </div>

            {/* Sister platform TLink */}
            <div className="pt-2">
              <a
                href="https://tlink.bond"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-xl bg-surface-2/90 border border-border/80 hover:border-lime/60 transition-all max-w-sm shadow-2xs"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-foreground group-hover:text-lime transition-colors">TLink: URL Shortener</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">Shorten, brand &amp; track custom links with instant QR codes.</p>
                </div>
                <span className="text-xs text-muted-foreground group-hover:text-foreground font-mono ml-2 shrink-0">tlink.bond ↗</span>
              </a>
            </div>
          </div>

          {/* Primary Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4 font-mono">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {popularCategories.map(cat => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-foreground transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4 font-mono">
              More Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              {moreCategories.map(cat => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-foreground transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/tools"
                  className="font-medium text-foreground hover:underline flex items-center gap-1 pt-1"
                >
                  View All Tools &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4 font-mono">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/blog" className="hover:text-foreground transition-colors">
                  Guides &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">
                  About TTech
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-foreground transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/dmca" className="hover:text-foreground transition-colors">
                  DMCA &amp; Copyright
                </Link>
              </li>
              <li>
                <Link href="/security" className="hover:text-foreground transition-colors">
                  Security Architecture
                </Link>
              </li>
              <li>
                <Link href="/editorial-guidelines" className="hover:text-foreground transition-colors">
                  Editorial Standards
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-foreground transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li className="pt-2">
                <a href="mailto:support@ttech.bond" className="text-xs font-mono text-foreground hover:underline">
                  support@ttech.bond
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Popular & Trending Online Utilities (SEO Internal Linking Hub) */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground">
              Popular Online Utilities
            </span>
            <Link href="/tools" className="text-xs font-mono text-muted-foreground hover:text-lime transition-colors">
              Explore {TOTAL_TOOLS} Tools &rarr;
            </Link>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-muted-foreground">
            <Link href="/tools/ratio-calculator" className="hover:text-foreground transition-colors">Ratio Calculator</Link>
            <Link href="/tools/video-aspect-ratio-calculator" className="hover:text-foreground transition-colors">Video Aspect Ratio Calculator</Link>
            <Link href="/tools/compound-interest-calculator" className="hover:text-foreground transition-colors">Compound Interest Calculator</Link>
            <Link href="/tools/mortgage-calculator" className="hover:text-foreground transition-colors">Mortgage Calculator</Link>
            <Link href="/tools/tip-calculator" className="hover:text-foreground transition-colors">Tip Calculator</Link>
            <Link href="/tools/word-to-pdf-converter" className="hover:text-foreground transition-colors">Word to PDF Converter</Link>
            <Link href="/tools/crop-pdf" className="hover:text-foreground transition-colors">Crop PDF</Link>
            <Link href="/tools/sign-pdf" className="hover:text-foreground transition-colors">Sign PDF Online</Link>
            <Link href="/tools/redact-pdf" className="hover:text-foreground transition-colors">Redact PDF</Link>
            <Link href="/tools/whois-lookup-tool" className="hover:text-foreground transition-colors">WHOIS Lookup Tool</Link>
            <Link href="/tools/robots-txt-generator" className="hover:text-foreground transition-colors">Robots.txt Generator</Link>
            <Link href="/tools/money-counter" className="hover:text-foreground transition-colors">Money Counter</Link>
            <Link href="/tools/emoji-counter" className="hover:text-foreground transition-colors">Emoji Counter</Link>
            <Link href="/tools/css-glassmorphism-generator" className="hover:text-foreground transition-colors">CSS Glassmorphism Generator</Link>
            <Link href="/tools/json-to-zod-schema-generator" className="hover:text-foreground transition-colors">JSON to Zod Schema</Link>
            <Link href="/tools/http-status-code-lookup" className="hover:text-foreground transition-colors">HTTP Status Code Lookup</Link>
            <Link href="/tools/image-dpi-checker" className="hover:text-foreground transition-colors">Image DPI Checker</Link>
            <Link href="/tools/svg-to-jpg-converter" className="hover:text-foreground transition-colors">SVG to JPG Converter</Link>
            <Link href="/tools/youtube-thumbnail-downloader" className="hover:text-foreground transition-colors">YouTube Thumbnail Downloader</Link>
            <Link href="/tools/youtube-tag-formatter" className="hover:text-foreground transition-colors">YouTube Tag Formatter</Link>
            <Link href="/tools/srt-subtitle-editor" className="hover:text-foreground transition-colors">SRT Subtitle Editor</Link>
            <Link href="/tools/team-name-generator" className="hover:text-foreground transition-colors">Team Name Generator</Link>
            <Link href="/tools/social-media-hook-analyzer" className="hover:text-foreground transition-colors">Social Media Hook Analyzer</Link>
            <Link href="/tools/word-count-for-seo" className="hover:text-foreground transition-colors">Word Count for SEO</Link>
            <Link href="/tools/how-long-will-my-money-last-calculator" className="hover:text-foreground transition-colors">Drawdown Calculator</Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} TTech. Free Online Tools for Everyday Tasks. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Built with modern web standards for the United States &amp; global web.
          </p>
        </div>
      </div>
    </footer>
  )
}

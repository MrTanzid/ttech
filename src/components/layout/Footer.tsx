import React from 'react'
import Link from 'next/link'
import { Shield, CheckCircle } from 'lucide-react'
import { CATEGORIES } from '@/lib/tools/categories'
import { Logo } from '@/components/brand/Logo'

export default function Footer() {
  const popularCategories = CATEGORIES.slice(0, 8)
  const moreCategories = CATEGORIES.slice(8)

  return (
    <footer className="w-full border-t border-border bg-surface-1 text-muted-foreground text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center group">
              <Logo size="md" showBadge={false} />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-sm">
              Free client-side online tools for calculations, conversions, and document operations. Built for engineers, students, and businesses.
            </p>
            <div className="flex flex-col gap-2 pt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-lime" />
                <span>100% in-browser processing for supported tools</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-lime" />
                <span>Standard formulas and verified calculation logic</span>
              </div>
            </div>

            {/* Sister platform TLink */}
            <div className="pt-2">
              <a
                href="https://tlink.bond"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 rounded-lg bg-surface-2 border border-border hover:border-white/20 transition-colors max-w-sm"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
                    <span className="text-xs font-medium text-foreground group-hover:text-lime transition-colors">TLink: URL Shortener</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">Shorten, brand, and track custom links with instant QR codes.</p>
                </div>
                <span className="text-xs text-muted-foreground group-hover:text-foreground font-mono ml-2 shrink-0">tlink.bond ↗</span>
              </a>
            </div>
          </div>

          {/* Primary Categories */}
          <div>
            <h3 className="text-xs font-mono font-medium text-foreground mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {popularCategories.map(cat => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Categories */}
          <div>
            <h3 className="text-xs font-mono font-medium text-foreground mb-4">
              More tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              {moreCategories.map(cat => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/tools"
                  className="font-medium text-foreground hover:text-lime transition-colors inline-flex items-center gap-1"
                >
                  View all 433 tools &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="text-xs font-mono font-medium text-foreground mb-4">
              Company &amp; legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors">
                  Guides &amp; blog
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  About TTech
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-muted-foreground hover:text-foreground transition-colors">
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                  Terms of service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-muted-foreground hover:text-foreground transition-colors">
                  Cookie policy
                </Link>
              </li>
              <li>
                <Link href="/dmca" className="text-muted-foreground hover:text-foreground transition-colors">
                  DMCA notices
                </Link>
              </li>
              <li>
                <Link href="/security" className="text-muted-foreground hover:text-foreground transition-colors">
                  Security architecture
                </Link>
              </li>
              <li>
                <Link href="/editorial-guidelines" className="text-muted-foreground hover:text-foreground transition-colors">
                  Editorial guidelines
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="text-muted-foreground hover:text-foreground transition-colors">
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

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} TTech. Free online tools for everyday tasks.
          </p>
          <p className="flex items-center gap-1">
            Zero server uploads. 100% private in-browser computation.
          </p>
        </div>
      </div>
    </footer>
  )
}

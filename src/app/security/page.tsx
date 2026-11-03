import React from 'react'
import { Metadata } from 'next'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { ShieldCheck, Lock, Terminal, Server, KeyRound, CheckCircle2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Security & Privacy Architecture - TTech',
  description: 'Learn about TTech security architecture: client-side memory execution, Web Crypto API standards, zero document persistence, and responsible disclosure.',
  alternates: {
    canonical: 'https://www.ttech.bond/security'
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: 'Security & Privacy Architecture | TTech',
    description: 'Explore the technical security controls, client-side cryptographic guarantees, and data isolation models behind TTech.',
    url: 'https://www.ttech.bond/security',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'Security & Privacy Architecture | TTech',
    description: 'TTech technical security disclosures and client-side privacy architecture.'
  }
}

export default function SecurityPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        'name': 'Security & Privacy Architecture - TTech',
        'url': 'https://www.ttech.bond/security',
        'description': 'Learn about TTech security architecture: client-side memory execution, Web Crypto API standards, zero document persistence, and responsible disclosure.'
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://www.ttech.bond'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Security Architecture',
            'item': 'https://www.ttech.bond/security'
          }
        ]
      }
    ]
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <Breadcrumbs items={[{ label: 'Security Architecture' }]} />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-secondary text-foreground text-xs font-mono font-medium border border-border">
            <Lock className="w-3.5 h-3.5 text-lime" />
            <span>Technical Security Disclosures</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Security &amp; Architecture Standards
          </h1>
          <p className="text-xs text-muted-foreground font-mono">Document Version: 2026.1</p>
        </div>

        <div className="p-5 rounded-xl bg-card border border-border shadow-xs flex items-start gap-3.5 text-sm text-foreground">
          <ShieldCheck className="w-5 h-5 text-lime shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="block font-semibold text-foreground">Client-Side Isolation Guarantee</strong>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              TTech was engineered to eliminate third-party data transmission risks. Processing of files, code snippets, cryptographic keys, and personal financial figures occurs entirely in the browser runtime sandbox without persistence.
            </p>
          </div>
        </div>

        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">1. In-Browser Sandboxing &amp; Zero File Storage</h2>
            <p>
              Unlike legacy online utility websites that upload documents to remote cloud storage buckets for server-side processing, TTech uses native browser APIs:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li><strong>PDF Processing:</strong> Document compilation, splitting, and merging execute using WebAssembly (<code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">pdf-lib</code>) directly inside your browser RAM.</li>
              <li><strong>Image Editing &amp; Resizing:</strong> Renders directly onto hardware-accelerated HTML5 Canvas memory buffers without disk writes.</li>
              <li><strong>CSV &amp; Data Tables:</strong> Handled through local stream tokenizers (<code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">Papa Parse</code>) without server ingestion.</li>
              <li><strong>Text &amp; Code Formatting:</strong> Evaluated inside localized JavaScript closures.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">2. Cryptographic Randomness &amp; CSPRNG Standards</h2>
            <p>
              Our security utilities (Password Generator, Hash Generator, UUID Generator) strictly adhere to industry cryptographic standards:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>We strictly prohibit the use of non-cryptographic pseudo-random engines (such as <code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">Math.random()</code>) for security-sensitive outputs.</li>
              <li>Random byte generation is executed via the browser&apos;s native <code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">window.crypto.getRandomValues()</code> API, which sources physical hardware entropy from the operating system kernel (compliant with FIPS 140-2).</li>
              <li>Cryptographic digests (SHA-256, SHA-512) utilize the standardized Subresource Integrity Web Crypto implementation.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">3. Server-Side Request Forgery (SSRF) Protection</h2>
            <p>
              For network lookup tools (such as DNS record inspection, HTTP status checks, and WHOIS lookups), our edge gateway enforces strict security filters:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>Target domains and IP addresses are parsed to reject private RFC 1918 subnets (<code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">10.0.0.0/8</code>, <code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">172.16.0.0/12</code>, <code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">192.168.0.0/16</code>).</li>
              <li>Loopback interfaces (<code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">127.0.0.0/8</code>, <code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">::1</code>) and internal local domains (<code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">.local</code>, <code className="font-mono text-xs bg-surface-2 px-1 py-0.5 rounded text-foreground">.internal</code>) are blocked.</li>
              <li>DNS-over-HTTPS (DoH) queries are routed through authenticated public resolvers with strict rate limits.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">4. Vulnerability Disclosure &amp; Bug Reporting</h2>
            <p>
              We welcome responsible security research. If you discover a security vulnerability or implementation defect, please report it to our engineering team at:
            </p>
            <div className="p-4 bg-surface-2 border border-border rounded-xl font-mono text-xs space-y-1">
              <div>Email: <a href="mailto:support@ttech.bond?subject=Security%20Vulnerability" className="text-primary hover:underline">support@ttech.bond</a></div>
              <div>Subject Line: Responsible Security Disclosure</div>
            </div>
            <p className="text-xs">
              Please include a reproducible proof-of-concept and allow our team adequate time to remediate the report prior to public disclosure.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}


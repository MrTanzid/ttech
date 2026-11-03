import React from 'react'
import { Metadata } from 'next'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { Cookie, ShieldCheck, CheckCircle2, Info } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Cookies & Local Storage Privacy Policy | TTech',
  description: 'Understand how TTech uses cookies and local browser storage to maintain interface preferences with zero behavioral profiling or tracking.',
  alternates: {
    canonical: 'https://www.ttech.bond/cookies'
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: 'Cookies & Local Storage Privacy Policy | TTech',
    description: 'Learn how TTech respects your privacy with minimal essential cookies and client-side preference storage.',
    url: 'https://www.ttech.bond/cookies',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'Cookies & Local Storage Privacy Policy | TTech',
    description: 'Essential cookie and storage disclosures for TTech.'
  }
}

export default function CookiePolicyPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        'name': 'Cookie Policy - TTech',
        'url': 'https://www.ttech.bond/cookies',
        'description': 'Understand how TTech uses cookies and local browser storage to maintain interface preferences with zero behavioral profiling or tracking.'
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
            'name': 'Cookie Policy',
            'item': 'https://www.ttech.bond/cookies'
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
        <Breadcrumbs items={[{ label: 'Cookie Policy' }]} />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-secondary text-foreground text-xs font-mono font-medium border border-border">
            <Cookie className="w-3.5 h-3.5 text-lime" />
            <span>Compliance &amp; Storage Transparency</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Cookies &amp; Local Storage Policy
          </h1>
          <p className="text-xs text-muted-foreground font-mono">Last updated: October 2026</p>
        </div>

        <div className="p-5 rounded-xl bg-card border border-border shadow-xs flex items-start gap-3.5 text-sm text-foreground">
          <ShieldCheck className="w-5 h-5 text-lime shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="block font-semibold text-foreground">Privacy-First Storage Principle</strong>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              TTech does not use invasive third-party cross-site tracking cookies. We utilize native browser localStorage strictly to preserve your user interface settings and recent tool history directly on your device.
            </p>
          </div>
        </div>

        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">1. What Are Cookies and Local Storage?</h2>
            <p>
              Cookies are small text fragments sent to your web browser by a website you visit. They help the website remember information about your visit. Local Storage (<code className="font-mono text-xs bg-surface-2 px-1.5 py-0.5 rounded text-foreground">window.localStorage</code>) is a modern HTML5 web standard that stores structured key-value data directly in your browser without transmitting it to remote web servers on every HTTP request.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">2. How TTech Uses Browser Storage</h2>
            <p>
              We limit our usage of local storage to necessary interface functionality:
            </p>
            <div className="overflow-x-auto border border-border rounded-xl">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-surface-2 text-foreground font-semibold border-b border-border">
                  <tr>
                    <th className="p-3 font-mono">Storage Key</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Purpose</th>
                    <th className="p-3">Lifespan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr>
                    <td className="p-3 font-mono text-primary">ttech_theme</td>
                    <td className="p-3">localStorage</td>
                    <td className="p-3">Remembers your Dark Mode or Light Mode theme selection.</td>
                    <td className="p-3">Persistent until cleared</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-primary">ttech_recent_tools</td>
                    <td className="p-3">localStorage</td>
                    <td className="p-3">Stores the slugs of the last 6 tools you used for the homepage shortcut dock.</td>
                    <td className="p-3">Persistent until cleared</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono text-primary">__gads / __gpi</td>
                    <td className="p-3">HTTP Cookie</td>
                    <td className="p-3">Google AdSense: Ad measurement, frequency capping, and fraud protection.</td>
                    <td className="p-3">13 months (Google policy)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">3. Google AdSense &amp; Advertising Cookies</h2>
            <p>
              We may display advertisements provided by Google AdSense to sustain free platform operations. Google and affiliated third-party ad networks use cookies to serve ads tailored to non-identifying technical criteria or prior browsing patterns.
            </p>
            <p>
              You can opt out of personalized ad targeting at any time via <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">Google Ads Settings</a> or through the cross-industry portal <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">AboutAds.info</a>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">4. Infrastructure &amp; Security Cookies</h2>
            <p>
              TTech may deploy standard content delivery network (CDN) edge routing to protect the platform against Distributed Denial of Service (DDoS) traffic and measure overall site availability. These infrastructure logs do not profile individual user identities or correlate calculations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">5. How You Can Manage or Clear Cookies</h2>
            <p>
              You maintain total control over your browser storage. You can delete stored cookies and localStorage items at any time through your browser preferences:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li><strong>Google Chrome:</strong> Settings &rarr; Privacy and security &rarr; Clear browsing data &rarr; Cookies and other site data.</li>
              <li><strong>Mozilla Firefox:</strong> Settings &rarr; Privacy &amp; Security &rarr; Cookies and Site Data &rarr; Clear Data.</li>
              <li><strong>Apple Safari:</strong> Settings &rarr; Privacy &rarr; Manage Website Data &rarr; Remove All.</li>
              <li><strong>Microsoft Edge:</strong> Settings &rarr; Cookies and site permissions &rarr; Manage and delete cookies and site data.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">6. Policy Updates and Inquiries</h2>
            <p>
              We may revise this Cookie Policy periodically to reflect technological or regulatory changes. Inquiries regarding this policy can be directed to our technical compliance team at <a href="mailto:support@ttech.bond" className="text-primary hover:underline font-medium">support@ttech.bond</a>.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}


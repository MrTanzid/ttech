import React from 'react'
import { Metadata } from 'next'
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs'
import { Shield, AlertCircle, FileCheck, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'DMCA & Copyright Policy - TTech',
  description: 'Digital Millennium Copyright Act (DMCA) notice and takedown procedure for TTech. Instructions for submitting copyright notices and counter-notifications.',
  alternates: {
    canonical: 'https://www.ttech.bond/dmca'
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: 'DMCA & Copyright Policy | TTech',
    description: 'Review TTech copyright compliance, designated agent contacts, and 17 U.S.C. § 512 takedown protocols.',
    url: 'https://www.ttech.bond/dmca',
    siteName: 'TTech',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'DMCA & Copyright Policy | TTech',
    description: 'DMCA notice guidelines and copyright compliance procedures.'
  }
}

export default function DmcaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        'name': 'DMCA & Copyright Policy - TTech',
        'url': 'https://www.ttech.bond/dmca',
        'description': 'Digital Millennium Copyright Act (DMCA) notice and takedown procedure for TTech.'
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
            'name': 'DMCA Policy',
            'item': 'https://www.ttech.bond/dmca'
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
        <Breadcrumbs items={[{ label: 'DMCA & Copyright' }]} />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-secondary text-foreground text-xs font-mono font-medium border border-border">
            <Shield className="w-3.5 h-3.5 text-lime" />
            <span>Intellectual Property Protection</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            DMCA &amp; Copyright Compliance
          </h1>
          <p className="text-xs text-muted-foreground font-mono">Effective Date: October 2026</p>
        </div>

        <div className="p-5 rounded-xl bg-card border border-border shadow-xs flex items-start gap-3.5 text-sm text-foreground">
          <FileCheck className="w-5 h-5 text-lime shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="block font-semibold text-foreground">17 U.S.C. § 512 Compliance</strong>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              TTech respects intellectual property rights and adheres to the Digital Millennium Copyright Act (DMCA) safe harbor provisions. We respond expeditiously to notices of alleged copyright infringement.
            </p>
          </div>
        </div>

        <div className="space-y-8 text-sm text-muted-foreground leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">1. User Content &amp; Local Processing Architecture</h2>
            <p>
              TTech operates primarily as a client-side utility suite. Files processed through our converters (such as PDF compression, image resizing, and CSV conversions) execute directly in the user&apos;s browser memory and are not hosted or publicly accessible on our web servers. However, to the extent that any content on the website is believed to infringe a copyright, the procedures below govern notice and removal.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">2. Requirements for Submitting a DMCA Takedown Notice</h2>
            <p>
              Pursuant to 17 U.S.C. § 512(c)(3), a valid notification of claimed infringement must be a written communication provided to our Designated Copyright Agent containing substantially the following elements:
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm">
              <li>A physical or electronic signature of a person authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.</li>
              <li>Identification of the copyrighted work claimed to have been infringed, or, if multiple works are covered by a single notification, a representative list of such works.</li>
              <li>Identification of the material claimed to be infringing or to be the subject of infringing activity, including the exact URL or link where the material is located.</li>
              <li>Information reasonably sufficient to permit us to contact you, such as an address, telephone number, and email address.</li>
              <li>A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.</li>
              <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">3. Designated Copyright Agent</h2>
            <p>
              Please direct all notifications of claimed infringement to our Designated Agent:
            </p>
            <div className="p-4 bg-surface-2 border border-border rounded-xl space-y-1 font-mono text-xs">
              <div className="text-foreground font-bold">TTech Legal &amp; Compliance Department</div>
              <div>Attn: Copyright Agent</div>
              <div>Email: <a href="mailto:support@ttech.bond?subject=DMCA%20Notice" className="text-primary hover:underline">support@ttech.bond</a></div>
              <div>Subject Line: DMCA Copyright Infringement Notification</div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">4. Counter-Notification Procedure</h2>
            <p>
              If material you submitted was removed or disabled as a result of a DMCA notice and you believe the removal was mistaken or misidentified, you may file a written counter-notification pursuant to 17 U.S.C. § 512(g)(3). A counter-notice must include:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
              <li>Your physical or electronic signature.</li>
              <li>Identification of the material that was removed and the URL where it previously appeared.</li>
              <li>A statement under penalty of perjury that you have a good faith belief the material was removed as a result of mistake or misidentification.</li>
              <li>Your name, address, telephone number, and consent to federal jurisdiction in the applicable court district.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">5. Repeat Infringer Policy</h2>
            <p>
              In accordance with Section 512(i)(1)(A) of the DMCA, TTech maintains a policy of terminating, in appropriate circumstances, access for users who repeatedly infringe intellectual property rights.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}


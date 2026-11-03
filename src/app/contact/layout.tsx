import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact TTech Support & Engineering Team | TTech',
  description: 'Get in touch with the TTech team. Report issues, suggest new developer or calculator tools, or reach out for inquiries.',
  alternates: {
    canonical: 'https://www.ttech.bond/contact',
  },
  openGraph: {
    title: 'Contact TTech Support & Engineering Team | TTech',
    description: 'Get in touch with the TTech team. Report issues, suggest new developer or calculator tools, or reach out for inquiries.',
    url: 'https://www.ttech.bond/contact',
    siteName: 'TTech',
    type: 'website',
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}


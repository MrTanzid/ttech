import { BlogPost } from './types'

export const post45: BlogPost = {
  id: 'post-45',
  slug: 'how-to-check-ssl-certificate-http-security-headers-guide',
  title: 'How to Check SSL Certificate Expiry & HTTP Security Headers (Complete 2026 Audit Guide)',
  subtitle: 'Verify live TLS 1.3 certificate chains, prevent unexpected HTTPS outages, and audit HSTS, CSP, X-Frame-Options, and Referrer-Policy headers.',
  excerpt: 'Inspect live SSL/TLS certificate expiration dates, issuer CAs, and HTTP security headers (HSTS, CSP, X-Content-Type-Options) in seconds.',
  author: {
    name: 'Tanzid Vance',
    role: 'Lead Security & Privacy Researcher, TTech'
  },
  publishedAt: '2026-11-25',
  updatedAt: '2026-11-26',
  readingTime: '8 min read',
  category: 'SEO & Domains',
  targetKeywords: [
    'check ssl certificate expiry online',
    'http security headers checker',
    'ssl certificate checker live',
    'hsts csp x-frame-options audit',
    'https seo security headers guide'
  ],
  searchQuestionsAnswered: [
    'How do you check when an SSL/TLS certificate expires?',
    'What HTTP security headers should every modern website return in 2026?',
    'Do HTTP security headers affect Google search rankings directly?',
    'How do CAA and DNS records protect SSL certificate issuance?'
  ],
  relatedToolSlugs: [
    'ssl-certificate-checker',
    'http-header-checker',
    'certificate-expiration-checker',
    'dns-record-lookup'
  ],
  tableOfContents: [
    { id: 'why-ssl-expiry-matters', title: '1. Why Expired SSL Certificates Break Traffic & SEO Trust' },
    { id: 'live-tls-inspection', title: '2. How to Inspect Your Live TLS Certificate & Expiry Date' },
    { id: 'six-essential-headers', title: '3. The 6 Essential HTTP Security Headers Explained' },
    { id: 'seo-vs-security', title: '4. How HTTPS & Security Headers Affect Google Rankings' },
    { id: 'dns-caa-hardening', title: '5. Hardening Certificate Issuance with DNS CAA Records' }
  ],
  contentSections: [
    {
      id: 'why-ssl-expiry-matters',
      title: '1. Why Expired SSL Certificates Break Traffic & SEO Trust',
      paragraphs: [
        'An expired or misconfigured TLS certificate immediately triggers full-page browser warnings ("Your connection is not private") across Chrome, Safari, and Edge. Users bounce before your page even loads, and Googlebot cannot reliably crawl or index URLs returning TLS handshake failures.',
        'Industry moves toward shorter certificate lifetimes (47-day and 90-day automated renewals) mean even well-run sites occasionally suffer silent ACME renewal failures. Checking live certificate status regularly prevents sudden outages.'
      ]
    },
    {
      id: 'live-tls-inspection',
      title: '2. How to Inspect Your Live TLS Certificate & Expiry Date',
      paragraphs: [
        'Run your domain through our live [SSL Certificate Checker](/tools/ssl-certificate-checker) or [Certificate Expiration Checker](/tools/certificate-expiration-checker). Both tools perform a real TLS handshake on port 443 to read the active leaf certificate’s **Issuer CA**, **TLS Protocol (e.g., TLSv1.3)**, **Valid From / Valid Until dates**, and exact **Days Remaining**.',
        'Set a calendar or monitoring alert whenever remaining validity drops below 14 days so you have time to fix broken DNS-01 or HTTP-01 renewal challenges before expiry.'
      ],
      callout: {
        type: 'tip',
        title: 'Direct Answer: Recommended TLS Baseline',
        text: 'Ensure your server negotiates TLS 1.2 or TLS 1.3, presents a valid full certificate chain matching both apex (example.com) and www (www.example.com) hostnames, and renews automatically at least 30 days before expiration.'
      }
    },
    {
      id: 'six-essential-headers',
      title: '3. The 6 Essential HTTP Security Headers Explained',
      paragraphs: [
        'Beyond TLS encryption in transit, modern web applications harden browser behavior using HTTP response headers. Test any live URL using our [HTTP Header Checker](/tools/http-header-checker) to see which headers are present or missing.'
      ],
      table: {
        headers: ['Security Header', 'Recommended Value', 'Protection Provided'],
        rows: [
          ['Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload', 'Forces HTTPS and blocks SSL-stripping downgrade attacks'],
          ['Content-Security-Policy', "default-src 'self'; frame-ancestors 'self'", 'Prevents XSS script injection and unauthorized framing'],
          ['X-Content-Type-Options', 'nosniff', 'Blocks browsers from MIME-sniffing non-executable files'],
          ['X-Frame-Options', 'SAMEORIGIN', 'Protects against legacy clickjacking iframe overlays'],
          ['Referrer-Policy', 'strict-origin-when-cross-origin', 'Prevents leaking sensitive query strings across domains'],
          ['Permissions-Policy', 'camera=(), microphone=(), geolocation=()', 'Disables unneeded browser hardware APIs']
        ]
      }
    },
    {
      id: 'seo-vs-security',
      title: '4. How HTTPS & Security Headers Affect Google Rankings',
      paragraphs: [
        'Google explicitly uses **HTTPS** as a lightweight ranking signal and requires valid TLS certificates for clean crawling and Search Console verification. While security headers such as CSP and `X-Content-Type-Options` are not direct ranking factors, they prevent injected malware, defacements, and clickjacking scripts (including third-party back-button hijacking scripts that violate Google’s spam policies) from destroying your domain reputation.'
      ]
    },
    {
      id: 'dns-caa-hardening',
      title: '5. Hardening Certificate Issuance with DNS CAA Records',
      paragraphs: [
        'To restrict which Certificate Authorities are allowed to issue SSL certificates for your domain, publish a **CAA (Certification Authority Authorization)** DNS record. Use TTech’s [DNS Record Lookup](/tools/dns-record-lookup) to verify your live CAA, SPF, DMARC, and A/AAAA records.'
      ]
    }
  ],
  faqs: [
    {
      question: 'How do I check when my website SSL certificate expires?',
      answer: 'Enter your domain into TTech’s SSL Certificate Checker. It performs a live TLS handshake on port 443 and displays the exact Valid Until date, days remaining, issuer CA, and TLS protocol version.'
    },
    {
      question: 'What is the most important HTTP security header to enable first?',
      answer: 'Start with Strict-Transport-Security (HSTS) alongside X-Content-Type-Options: nosniff and X-Frame-Options: SAMEORIGIN. These three headers carry minimal risk of breaking frontend assets while blocking downgrade, MIME-sniffing, and clickjacking attacks.'
    },
    {
      question: 'Can a bad Content-Security-Policy break Google Analytics or AdSense?',
      answer: 'Yes. A strict CSP without allowlisting your analytics or ad script origins will block them in the browser. Always test CSP changes in Content-Security-Policy-Report-Only mode before enforcing them.'
    }
  ]
}

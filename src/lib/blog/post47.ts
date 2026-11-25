import { BlogPost } from './types'

export const post47: BlogPost = {
  id: 'post-47',
  slug: 'technical-seo-audit-checklist-canonical-broken-links-2026',
  title: '2026 Technical SEO, GEO & AEO Audit Checklist (Canonicals, Broken Links & AI Readiness)',
  subtitle: 'A practical engineering checklist to rank in Google’s 2026 Core Updates and get cited inside Google AI Overviews, ChatGPT Search, and Perplexity.',
  excerpt: 'Audit canonical tags, broken links, Core Web Vitals (INP), image alt text, and AI crawler access with this 2026 SEO, GEO, and AEO technical checklist.',
  author: {
    name: 'Julian Chen',
    role: 'Principal Network & Machine Learning Specialist, TTech'
  },
  publishedAt: '2026-11-26',
  updatedAt: '2026-11-26',
  readingTime: '9 min read',
  category: 'SEO & Domains',
  targetKeywords: [
    'technical seo audit checklist 2026',
    'geo aeo optimization checklist',
    'canonical url and broken link checker',
    'google ai overviews technical seo',
    'core web vitals inp seo checklist'
  ],
  searchQuestionsAnswered: [
    'What changed in Google SEO and AI search optimization in 2026?',
    'How do canonical tags and broken links affect crawl budget and rankings?',
    'Which AI crawlers should robots.txt allow for ChatGPT and Perplexity citations?',
    'What structured data schemas still matter most in 2026?'
  ],
  relatedToolSlugs: [
    'canonical-url-checker',
    'broken-link-checker',
    'image-alt-text-checker',
    'robots-txt-tester'
  ],
  tableOfContents: [
    { id: 'google-2026-shifts', title: '1. What Changed in Google Search & AI Overviews (2025–2026)' },
    { id: 'crawl-and-canonical', title: '2. Canonical Tags, Redirect Chains & Broken Link Hygiene' },
    { id: 'cwv-and-inp', title: '3. Core Web Vitals (LCP, INP, CLS) & Bundle Discipline' },
    { id: 'geo-aeo-citations', title: '4. GEO & AEO: Structuring Pages for AI Citations' },
    { id: 'robots-ai-crawlers', title: '5. Managing Googlebot vs. AI Search Bots in robots.txt' }
  ],
  contentSections: [
    {
      id: 'google-2026-shifts',
      title: '1. What Changed in Google Search & AI Overviews (2025–2026)',
      paragraphs: [
        'Google’s 2025–2026 Core and Spam Updates merged helpful-content signals deeply into core ranking while tightening enforcement against **scaled template content**, thin programmatic pages, and fabricated `AggregateRating` structured data.',
        'At the same time, Google’s 2026 Generative AI Search guidance emphasizes that **GEO/AEO is rooted in strong SEO fundamentals**: clean server-rendered HTML, fast Core Web Vitals, authentic first-hand utility, and unambiguous entity schema—not tricks or keyword stuffing.'
      ],
      callout: {
        type: 'tip',
        title: 'Direct Answer: The 2026 Ranking Formula',
        text: 'Pages win Google Page 1 and AI citations in 2026 when they combine (1) self-referencing canonicals and clean 200 status codes, (2) fast INP under 200ms, (3) unique non-boilerplate depth, and (4) self-contained answer capsules backed by tables and primary sources.'
      }
    },
    {
      id: 'crawl-and-canonical',
      title: '2. Canonical Tags, Redirect Chains & Broken Link Hygiene',
      paragraphs: [
        'Duplicate URLs (trailing slashes, `http://` vs `https://`, apex vs `www`, or near-identical programmatic slugs) split link equity. Verify every indexable page declares a clean self-referencing `<link rel="canonical">` using our [Canonical URL Checker](/tools/canonical-url-checker).',
        'Next, scan key landing pages with our [Broken Link Checker](/tools/broken-link-checker) to eliminate dead `404` outbound and internal links, and inspect missing `alt` attributes with our [Image Alt Text Checker](/tools/image-alt-text-checker).'
      ]
    },
    {
      id: 'cwv-and-inp',
      title: '3. Core Web Vitals (LCP, INP, CLS) & Bundle Discipline',
      paragraphs: [
        'Core Web Vitals remain a confirmed Google ranking tie-breaker. **INP (Interaction to Next Paint)** replaced FID as the responsiveness metric: pages that ship huge unused client JavaScript bundles stall main-thread hydration and fail INP on mid-tier mobile phones.',
        'Target **LCP ≤ 2.5s**, **INP ≤ 200ms**, and **CLS ≤ 0.1** by keeping content server-rendered, lazy-loading interactive widgets with code splitting, and serving WebP/AVIF images.'
      ]
    },
    {
      id: 'geo-aeo-citations',
      title: '4. GEO & AEO: Structuring Pages for AI Citations',
      paragraphs: [
        'Retrieval-Augmented Generation (RAG) pipelines used by Google AI Overviews, ChatGPT Search, and Perplexity extract self-contained passages rather than reading an entire 3,000-word article linearly. Place a 30–50 word **Direct Answer** directly under question-style H2 headings, follow with comparative HTML tables or formulas, and bind entities via `SoftwareApplication`, `Article`, `Organization`, and `BreadcrumbList` JSON-LD.'
      ]
    },
    {
      id: 'robots-ai-crawlers',
      title: '5. Managing Googlebot vs. AI Search Bots in robots.txt',
      paragraphs: [
        'Understand the difference between AI **training** tokens (`GPTBot`, `Google-Extended`, `ClaudeBot`) and AI **search/citation** tokens (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`). Blocking `OAI-SearchBot` or `PerplexityBot` removes your site from real-time answer citations. Test your rules cleanly in our [Robots.txt Tester](/tools/robots-txt-tester).'
      ],
      table: {
        headers: ['Bot Token', 'Company', 'Controls Search Citation?', 'Controls Model Training?'],
        rows: [
          ['Googlebot', 'Google', 'Yes (Search & AI Overviews)', 'No (see Google-Extended)'],
          ['Google-Extended', 'Google', 'No', 'Yes (Gemini / GenAI training)'],
          ['OAI-SearchBot', 'OpenAI', 'Yes (ChatGPT Search)', 'No (see GPTBot)'],
          ['GPTBot', 'OpenAI', 'No', 'Yes'],
          ['Claude-SearchBot', 'Anthropic', 'Yes (Claude Search)', 'No (see ClaudeBot)'],
          ['PerplexityBot', 'Perplexity', 'Yes (Perplexity index)', 'No']
        ]
      }
    }
  ],
  faqs: [
    {
      question: 'Does blocking Google-Extended remove my site from Google AI Overviews?',
      answer: 'No. Google-Extended only opts out of Gemini model training and grounding datasets. Google Search indexing and AI Overviews follow Googlebot rules.'
    },
    {
      question: 'Why did Google remove HowTo and restrict FAQ rich results?',
      answer: 'Google deprecated HowTo rich results and restricted FAQ rich snippets to authoritative government and health domains to reduce SERP clutter. However, clean FAQPage, SoftwareApplication, and Article JSON-LD still helps search engines and AI systems parse entities and Q&A pairs.'
    },
    {
      question: 'How long does it take Google to re-evaluate a fixed canonical tag?',
      answer: 'Google may keep a URL inside an old duplicate cluster for up to two weeks while re-crawling and re-evaluating canonical signals, so verify fixes in Search Console URL Inspection rather than expecting instant changes.'
    }
  ]
}

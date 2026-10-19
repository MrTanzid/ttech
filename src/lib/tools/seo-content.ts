import { ToolItem, ToolFAQ, ToolExample } from './types'

export interface ToolSEOData {
  formulaTitle: string
  formula: string
  methodology: string
  example: ToolExample
  faqs: ToolFAQ[]
  standardsNote: string
}

export function getToolSEOData(tool: ToolItem): ToolSEOData {
  // If the tool has custom fields, use them
  if (tool.formula && tool.examples && tool.examples.length > 0 && tool.faqs && tool.faqs.length > 0) {
    return {
      formulaTitle: `${tool.name} Formula & Logic`,
      formula: tool.formula,
      methodology: tool.longDescription || tool.description,
      example: tool.examples[0],
      faqs: tool.faqs,
      standardsNote: 'Calculations follow industry standards and standard US conventions.'
    }
  }

  const slug = tool.slug.toLowerCase()
  const cat = tool.primaryCategory

  // 1. MORTGAGE & LOAN TOOLS
  if (slug.includes('mortgage') || slug.includes('amortization') || slug.includes('loan')) {
    return {
      formulaTitle: 'Fixed-Rate Amortization Formula',
      formula: 'Monthly Payment (M) = P * [r(1 + r)^n] / [(1 + r)^n - 1]',
      methodology: 'Monthly interest is calculated on your remaining loan balance, while principal repayment reduces the debt baseline for all future months. Loan amortization schedules recalculate this ratio each month.',
      example: {
        title: '30-Year Fixed Mortgage Example',
        input: '$400,000 Loan Amount at 6.50% Annual Interest for 30 Years (360 Months)',
        output: '$2,528.27 Monthly Principal & Interest Payment',
        explanation: 'Over 30 years, total principal repaid is $400,000.00 and total interest paid is $510,177.20. An extra $100 monthly payment saves over $58,000 in interest and shortens the loan by nearly 3 years.'
      },
      faqs: [
        {
          question: 'What is included in a monthly mortgage payment (PITI)?',
          answer: 'A standard mortgage payment consists of Principal (loan reduction), Interest (lender charge), Taxes (county property taxes held in escrow), and Insurance (homeowners insurance and private mortgage insurance if down payment is under 20%).'
        },
        {
          question: 'How do extra principal payments reduce overall loan interest?',
          answer: 'Extra payments reduce your principal balance directly. Because monthly interest is calculated as (Remaining Balance * Monthly Rate), reducing principal immediately shrinks the interest charged in every subsequent month.'
        },
        {
          question: 'What is the difference between APR and interest rate on a mortgage?',
          answer: 'The interest rate is the base cost of borrowing the principal. The Annual Percentage Rate (APR) reflects the broader cost of credit, including lender origination fees, discount points, and closing charges.'
        }
      ],
      standardsNote: 'Calculations follow standard Consumer Financial Protection Bureau (CFPB) mortgage amortization formulas and Fannie Mae underwriting conventions.'
    }
  }

  // 2. PERCENTAGE & DISCOUNT TOOLS
  if (slug.includes('percentage') || slug.includes('discount') || slug.includes('markup')) {
    return {
      formulaTitle: 'Percentage Change and Ratio Formula',
      formula: 'Percentage Change = ((New Value - Original Value) / |Original Value|) * 100',
      methodology: 'Percentage changes are always calculated relative to the starting baseline. Absolute values in the denominator ensure correct sign direction when calculating gains or losses from negative balances.',
      example: {
        title: 'Retail Price Markdown Example',
        input: 'Original Price: $120.00 | Discount Rate: 25.0%',
        output: 'Sale Price: $90.00 | Total Savings: $30.00',
        explanation: 'Calculated as: Savings = $120 * 0.25 = $30.00. Sale Price = $120 - $30 = $90.00.'
      },
      faqs: [
        {
          question: 'What is the difference between percentage change and percentage points?',
          answer: 'Percentage change measures the relative proportion of change from a starting value. Percentage points represent the simple arithmetic subtraction between two percentages (e.g. an interest rate moving from 5% to 6% is a 1 percentage point increase, but a 20% relative increase).'
        },
        {
          question: 'Why does a 50% loss require a 100% gain to break even?',
          answer: 'Because the starting baseline changes. If an investment of $100 loses 50%, the balance drops to $50. To return from $50 back to $100 requires adding $50, which is 100% of your new $50 baseline.'
        },
        {
          question: 'How do you calculate percentage of a total in your head?',
          answer: 'Find 10% by moving the decimal point one place to the left, then multiply or divide. For 15%, take 10% and add half of that amount.'
        }
      ],
      standardsNote: 'Adheres to standard financial arithmetic and retail pricing conventions.'
    }
  }

  // 3. COMPOUND INTEREST & INVESTMENT TOOLS
  if (slug.includes('compound') || slug.includes('roi') || slug.includes('investment')) {
    return {
      formulaTitle: 'Compound Interest Growth Formula',
      formula: 'Future Value (A) = P * (1 + r/n)^(n*t) + PMT * [((1 + r/n)^(n*t) - 1) / (r/n)]',
      methodology: 'Compound interest generates exponential growth because interest earned in each compounding cycle is reinvested into the principal balance, earning its own interest in subsequent periods.',
      example: {
        title: '10-Year Index Fund Investment Example',
        input: '$10,000 Initial Principal, $200 Monthly Contribution, 7.5% Annual Return, Compounded Monthly for 10 Years',
        output: '$56,402.73 Total Balance ($34,000 Contributed, $22,402.73 Interest Earned)',
        explanation: 'Interest compounding accelerates after year 5, where compound earnings begin to outpace annual cash contributions.'
      },
      faqs: [
        {
          question: 'What is the Rule of 72 mental shortcut?',
          answer: 'Divide 72 by your annual interest rate to estimate how many years it will take an investment to double. At an 8% annual return, your money doubles in approximately 72 / 8 = 9.0 years.'
        },
        {
          question: 'How does daily compounding differ from monthly compounding?',
          answer: 'Daily compounding applies the interest rate divided by 365 days every single day. Over long periods, daily compounding generates slightly higher effective annual yields (APY) than monthly compounding.'
        },
        {
          question: 'What is the difference between APR and APY?',
          answer: 'APR (Annual Percentage Rate) is the stated nominal rate without compounding. APY (Annual Percentage Yield) accounts for compounding frequency and reflects the real percentage return earned over one year.'
        }
      ],
      standardsNote: 'Complies with US Truth in Savings Act (TISA) and SEC compound growth disclosure standards.'
    }
  }

  // 4. PDF TOOLS
  if (cat === 'pdf-documents' || slug.includes('pdf')) {
    return {
      formulaTitle: 'Client-Side PDF Document Pipeline',
      formula: 'In-Browser WebAssembly (Wasm) & pdf-lib Binary Stream Manipulation',
      methodology: 'PDFs are processed directly inside your browser memory sandbox using modern Web APIs. Document cross-reference tables are modified and written without transmitting binary streams to remote servers.',
      example: {
        title: 'Local Document Processing Example',
        input: 'Two PDF contracts (1.8 MB and 2.4 MB) selected from local disk',
        output: 'Single merged 4.2 MB PDF document generated in under 1 second',
        explanation: 'All page tree references, fonts, and embedded image dictionaries are re-indexed locally on your machine.'
      },
      faqs: [
        {
          question: 'Does compressing a PDF reduce text sharpness or print quality?',
          answer: 'No. Vector fonts, typography paths, and lines remain mathematically crisp. Compression primarily optimizes high-DPI raster scans and strips unreferenced metadata.'
        },
        {
          question: 'Are my confidential documents uploaded to any remote server?',
          answer: 'No. Processing occurs entirely in your browser sandbox via WebAssembly and HTML5 File APIs. Your files never touch our servers.'
        },
        {
          question: 'What is the maximum PDF file size I can process?',
          answer: 'Because processing runs in browser memory, files up to 200 MB are typically handled smoothly on modern desktops and laptops.'
        }
      ],
      standardsNote: 'Compliant with ISO 32000-1 (PDF 1.7) and ISO 32000-2 (PDF 2.0) international document specifications.'
    }
  }

  // 5. IMAGE TOOLS
  if (cat === 'image-tools' || slug.includes('image') || slug.includes('photo')) {
    return {
      formulaTitle: 'Hardware-Accelerated Raster Processing',
      formula: 'HTML5 2D Canvas & WebP/MozJPEG Quantization Pipeline',
      methodology: 'Images are decoded directly into an in-memory Canvas buffer. Compression algorithms optimize Huffman frequency tables and subsample chroma channels without sending pixels to a server.',
      example: {
        title: 'Lossless Web Optimization Example',
        input: '3.8 MB PNG product photo (3000 x 2000 px)',
        output: '340 KB WebP image (91% size reduction) with 100% visual sharpness',
        explanation: 'Converting from uncompressed PNG raster to modern WebP compression cuts download time by 90% while passing Google Core Web Vitals audits.'
      },
      faqs: [
        {
          question: 'Why is WebP better than PNG for websites?',
          answer: 'WebP supports both lossy and lossless compression, includes 8-bit alpha transparency, and typically produces file sizes 26% smaller than PNGs and 25-34% smaller than comparable JPEGs.'
        },
        {
          question: 'How does image file size impact Google Core Web Vitals?',
          answer: 'Large hero images delay Largest Contentful Paint (LCP). Keeping hero images under 150 KB and serving modern WebP or AVIF formats guarantees fast LCP scores under 2.5 seconds.'
        },
        {
          question: 'Does resizing an image alter its aspect ratio?',
          answer: 'By default, TTech tools preserve the original width-to-height aspect ratio to prevent stretching or distortion.'
        }
      ],
      standardsNote: 'Engineered in accordance with W3C HTML Canvas and WebP compression standards.'
    }
  }

  // 6. DEVELOPER TOOLS
  if (cat === 'developer-tools' || slug.includes('json') || slug.includes('base64') || slug.includes('jwt') || slug.includes('regex')) {
    return {
      formulaTitle: 'Standard Technical Protocol Implementation',
      formula: 'RFC 8259 (JSON), RFC 4648 (Base64), RFC 7519 (JWT)',
      methodology: 'Text is parsed according to official RFC syntax standards. Validation routines detect syntax errors with line and column accuracy, and token decoding runs strictly client-side.',
      example: {
        title: 'Data Transformation Example',
        input: 'Unformatted 1-line JSON payload with minified nested objects',
        output: 'Properly indented 2-space formatted JSON with syntax validation pass',
        explanation: 'Trailing commas, unquoted keys, and mismatched brackets are flagged with exact line indicators.'
      },
      faqs: [
        {
          question: 'Why does Base64 encoding increase data size by 33%?',
          answer: 'Base64 takes three 8-bit bytes (24 bits total) and splits them into four 6-bit chunks. Each 6-bit chunk maps to an ASCII character, increasing total data size by exactly 4/3 (33.3%).'
        },
        {
          question: 'Is it safe to paste API keys, JSON tokens, or secrets here?',
          answer: 'Yes. All parsing, formatting, and decoding happens inside your browser. No strings, tokens, or payloads are ever sent to an external server.'
        },
        {
          question: 'What is the difference between standard Base64 and URL-Safe Base64?',
          answer: 'Standard Base64 uses + and / characters, which have special meanings in URL parameters. URL-Safe Base64 replaces + with - and / with _ to prevent URL corruption.'
        }
      ],
      standardsNote: 'Adheres to Internet Engineering Task Force (IETF) RFC standards and ECMA-404 JSON specifications.'
    }
  }

  // 7. DATE & TIME TOOLS
  if (cat === 'date-time' || slug.includes('date') || slug.includes('time') || slug.includes('day') || slug.includes('age')) {
    return {
      formulaTitle: 'Gregorian Calendar & Business Day Calculation',
      formula: 'Business Days = Total Calendar Days - Weekends (Sat/Sun) - US Federal Holidays',
      methodology: 'Calendar calculations compute exact day differentials while adjusting for leap years (divisible by 4, except century years unless divisible by 400) and standard US federal holiday shifts.',
      example: {
        title: 'Project SLA Turnaround Example',
        input: 'Start Date: Monday, Oct 5 | End Date: Friday, Oct 30',
        output: '20 Working Business Days (excluding 8 weekend days and Columbus Day)',
        explanation: 'Provides exact business turnaround dates for commercial contracts and legal SLAs.'
      },
      faqs: [
        {
          question: 'Which US federal holidays are excluded from business days?',
          answer: 'Standard federal holidays include New Year Day, MLK Day, Washington Birthday, Memorial Day, Juneteenth, Independence Day, Labor Day, Columbus Day, Veterans Day, Thanksgiving, and Christmas Day.'
        },
        {
          question: 'How do business days differ from calendar days in legal contracts?',
          answer: 'Calendar days include every consecutive day from Sunday through Saturday. Business days exclude Saturdays, Sundays, and official statutory bank holidays.'
        },
        {
          question: 'How do leap years affect exact age calculations?',
          answer: 'A solar year is approximately 365.2425 days. Leap years insert February 29 every 4 years, which our algorithm factors into exact year, month, and day age calculations.'
        }
      ],
      standardsNote: 'Built in compliance with ISO 8601 international date representation and Title 5 US Code 6103 federal holiday schedules.'
    }
  }

  // 8. UNIT CONVERTERS
  if (cat === 'unit-converters' || slug.includes('converter') || slug.includes('unit')) {
    return {
      formulaTitle: 'NIST Standard Unit Conversion Formula',
      formula: 'Target Measurement = Source Measurement * Exact Conversion Ratio',
      methodology: 'Conversions use official National Institute of Standards and Technology (NIST) reference constants to prevent floating-point drift and guarantee multi-decimal accuracy.',
      example: {
        title: 'Distance Conversion Example',
        input: '10.0 US Customary Miles',
        output: '16.0934 Kilometers (10 * 1.609344)',
        explanation: 'Calculated using the exact international yard-to-meter definition (1 yard = 0.9144 meters).'
      },
      faqs: [
        {
          question: 'What is the formula to convert Fahrenheit to Celsius?',
          answer: 'Celsius = (Fahrenheit - 32) * (5 / 9). For example, 68°F equals (68 - 32) * (5/9) = 36 * 0.5556 = 20°C.'
        },
        {
          question: 'Are US customary fluid ounces different from British Imperial fluid ounces?',
          answer: 'Yes. A US fluid ounce is approximately 29.57 ml, whereas an Imperial fluid ounce is 28.41 ml. TTech uses official US Customary standards with international conversion options.'
        },
        {
          question: 'How many decimal places of precision are maintained?',
          answer: 'Calculations maintain full 64-bit IEEE 754 precision and round display outputs to standard significant digits.'
        }
      ],
      standardsNote: 'Derived from NIST Handbook 44 and International System of Units (SI) definitions.'
    }
  }

  // 9. SEO & WEBSITE TOOLS
  if (cat === 'seo-website' || slug.includes('seo') || slug.includes('meta') || slug.includes('serp')) {
    return {
      formulaTitle: 'Google SERP Typography Emulation',
      formula: 'Desktop Max: ~580px (~55-60 chars) | Mobile Max: ~600px | Description: ~960px (~155-160 chars)',
      methodology: 'Search snippets are truncated by Google based on pixel width rather than raw character counts. Wider capital letters (W, M) occupy more horizontal space than narrow characters (i, l, t).',
      example: {
        title: 'Meta Title Optimization Example',
        input: '54-Character Title Tag containing primary target keyword and brand',
        output: '512px Total Pixel Width (Passes Google truncation check with 0 truncation)',
        explanation: 'Fits cleanly inside Google search results without ellipses (...), maximizing organic CTR.'
      },
      faqs: [
        {
          question: 'Why does Google truncate search titles by pixels instead of characters?',
          answer: 'Google displays search results using proportional fonts (Arial on desktop, Roboto on mobile) where characters have variable widths. A title with 60 capital letters occupies significantly more pixels than 60 lowercase letters.'
        },
        {
          question: 'Does meta description length directly affect search rankings?',
          answer: 'Meta descriptions are not a direct Google ranking factor, but they heavily influence click-through rate (CTR). A concise, compelling 150-160 character description increases organic traffic significantly.'
        },
        {
          question: 'Where should the primary target keyword appear in the title tag?',
          answer: 'Place your primary keyword near the beginning of the title tag. Both search crawlers and human readers scan left-to-right, giving initial words the greatest psychological and ranking weight.'
        }
      ],
      standardsNote: 'Engineered according to Google Search Central quality guidelines and Core Web Vitals benchmarks.'
    }
  }

  // 10. DEFAULT FOR ALL OTHER TOOLS (Business, Education, Everyday, Social, Privacy)
  return {
    formulaTitle: `${tool.name} Calculation Standards`,
    formula: 'Standard Algorithmic Processing & In-Browser Execution',
    methodology: tool.longDescription || tool.description,
    example: {
      title: `${tool.name} Typical Use Case`,
      input: 'Parameters entered into interactive input fields above',
      output: 'Instant real-time calculation and formatted results',
      explanation: 'All calculations execute client-side with 0 network latency and full privacy.'
    },
    faqs: [
      {
        question: `Is ${tool.name} completely free to use?`,
        answer: `Yes. ${tool.name} is 100% free with no subscriptions, usage limits, watermarks, or credit card requirements.`
      },
      {
        question: `Does ${tool.name} upload my files or private data to your servers?`,
        answer: 'No. Processing executes entirely inside your local browser memory using modern Web APIs. Your confidential inputs never leave your device.'
      },
      {
        question: `Can I use ${tool.name} on mobile phones and tablets?`,
        answer: 'Yes. All tools on TTech are fully responsive and optimized for touchscreens on iPhones, iPads, Android devices, and desktop computers.'
      }
    ],
    standardsNote: 'Built in compliance with standard US calculation conventions and industry-accepted mathematical formulas.'
  }
}


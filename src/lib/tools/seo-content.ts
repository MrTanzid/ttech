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

  // 10. SALARY, PAYCHECK, WAGE & HOURLY COMPENSATION
  if (slug.includes('salary') || slug.includes('paycheck') || slug.includes('hourly') || slug.includes('wage') || slug.includes('overtime')) {
    return {
      formulaTitle: 'Standard FLSA Annual Compensation Formula',
      formula: 'Annual Salary = Hourly Rate * 2,080 Hours (40 hours/week * 52 weeks)',
      methodology: 'The standard US corporate work year contains exactly 2,080 billable hours across 52 weeks. Overtime under the Fair Labor Standards Act (FLSA) is calculated at 1.5 times the regular rate for hours worked beyond 40 in a single workweek.',
      example: {
        title: '$35.00/Hour Full-Time Compensation Example',
        input: '$35.00/hour regular wage, 40 hours per week, 5 hours weekly overtime at 1.5x',
        output: 'Regular: $72,800/year | Overtime: $13,650/year | Total Gross: $86,450/year ($3,325 biweekly)',
        explanation: 'Regular earnings equal $35 * 2,080 = $72,800. Overtime rate is $52.50/hour ($35 * 1.5), adding $262.50 weekly across 52 weeks ($13,650 total).'
      },
      faqs: [
        {
          question: 'Why do payroll calculators use 2,080 hours instead of 2,000?',
          answer: 'A standard year has 52 weeks. Multiplying 40 hours per week by 52 weeks equals exactly 2,080 working hours. Using 2,000 hours creates an artificial 3.85% undercount in annual earnings.'
        },
        {
          question: 'How do you calculate biweekly vs semimonthly paychecks?',
          answer: 'Biweekly workers receive 26 paychecks per year (every two weeks, meaning two months have three paychecks). Semimonthly workers receive exactly 24 paychecks per year (typically on the 15th and last day of the month).'
        },
        {
          question: 'What mandatory deductions are withheld from a US paycheck?',
          answer: 'Mandatory federal withholdings include Federal Income Tax, Social Security tax (6.2% up to the annual wage cap), and Medicare tax (1.45% with no wage ceiling), plus applicable state and local income taxes.'
        }
      ],
      standardsNote: 'Calculated in accordance with US Department of Labor Fair Labor Standards Act (FLSA) regulations and IRS Publication 15-T withholding tables.'
    }
  }

  // 11. BMI, CALORIE, BMR, TDEE & FITNESS
  if (slug.includes('bmi') || slug.includes('bmr') || slug.includes('tdee') || slug.includes('calorie') || slug.includes('weight') || slug.includes('fitness')) {
    return {
      formulaTitle: 'CDC & WHO Anthropometric Formula',
      formula: 'Imperial: BMI = (Weight [lbs] / (Height [in])^2) * 703 | Metric: BMI = Weight [kg] / (Height [m])^2',
      methodology: 'Body Mass Index quantifies tissue mass based on height and weight. Basal Metabolic Rate (BMR) uses the clinically validated Mifflin-St Jeor equation to compute baseline caloric expenditure at complete physical rest.',
      example: {
        title: 'Adult BMI & Basal Caloric Assessment',
        input: 'Height: 5 ft 10 in (70 inches) | Weight: 168 lbs | Age: 30 | Male',
        output: 'BMI: 24.1 (Normal Weight Category) | BMR: ~1,735 kcal/day | TDEE (Moderate Activity): ~2,690 kcal/day',
        explanation: 'Calculated as: 168 / (70^2) * 703 = 168 / 4900 * 703 = 24.10. Falling between 18.5 and 24.9 places this result in the healthy reference range.'
      },
      faqs: [
        {
          question: 'What are the official CDC Body Mass Index categories for adults?',
          answer: 'Underweight: BMI below 18.5; Normal / Healthy Weight: BMI 18.5 to 24.9; Overweight: BMI 25.0 to 29.9; Obesity: BMI 30.0 and above.'
        },
        {
          question: 'Why does BMI sometimes misclassify muscular athletes?',
          answer: 'BMI measures total body mass relative to height without distinguishing between dense muscle tissue and adipose fat tissue. Muscular athletes often register an "overweight" BMI despite maintaining low body fat percentages.'
        },
        {
          question: 'What is the Mifflin-St Jeor equation for BMR?',
          answer: 'Men: BMR = (10 * weight in kg) + (6.25 * height in cm) - (5 * age in years) + 5. Women: BMR = (10 * weight in kg) + (6.25 * height in cm) - (5 * age in years) - 161.'
        }
      ],
      standardsNote: 'Follows Centers for Disease Control and Prevention (CDC) clinical guidelines and World Health Organization (WHO) adult anthropometric thresholds.'
    }
  }

  // 12. MATH, FRACTIONS, RATIOS, DECIMALS & ALGEBRA
  if (slug.includes('fraction') || slug.includes('ratio') || slug.includes('decimal') || slug.includes('square-root') || slug.includes('algebra') || slug.includes('average')) {
    return {
      formulaTitle: 'Euclidean Algorithm & Exact Arithmetic Reduction',
      formula: 'Fraction Simplification: (Numerator / GCD) / (Denominator / GCD) | Ratio: A : B = A/GCD : B/GCD',
      methodology: 'Fractions and ratios are reduced to simplest terms by computing the Greatest Common Divisor (GCD) using the Euclidean algorithm: gcd(a, b) = gcd(b, a mod b) until the remainder reaches zero.',
      example: {
        title: 'Fraction Addition & Simplification Example',
        input: 'Add 3/8 + 5/12',
        output: 'Sum: 19/24 (Decimal: 0.79167)',
        explanation: 'Least Common Multiple of denominators 8 and 12 is 24. Converted fractions: (3 * 3)/24 = 9/24 and (5 * 2)/24 = 10/24. 9/24 + 10/24 = 19/24. Since 19 is prime, 19/24 is irreducible.'
      },
      faqs: [
        {
          question: 'How do you convert any decimal into a fraction?',
          answer: 'Count the decimal places (d). Write the digits over 10^d. Then divide both numerator and denominator by their greatest common divisor (e.g. 0.375 has 3 decimal places: 375/1000. GCD of 375 and 1000 is 125, reducing to 3/8).'
        },
        {
          question: 'What is the difference between Mean, Median, and Mode?',
          answer: 'Mean is the sum of all values divided by the count. Median is the middle number when sorted in numerical order. Mode is the value that appears most frequently in the dataset.'
        },
        {
          question: 'How do you calculate a ratio proportion (A:B = C:D)?',
          answer: 'Use cross-multiplication: A * D = B * C. To solve for an unknown variable D: D = (B * C) / A.'
        }
      ],
      standardsNote: 'Engineered with IEEE 754 double-precision floating point math and exact rational fraction arithmetic.'
    }
  }

  // 13. SECURITY, PASSWORDS, HASHING & CRYPTOGRAPHY
  if (cat === 'security' || slug.includes('password') || slug.includes('hash') || slug.includes('crypto') || slug.includes('encrypt') || slug.includes('uuid')) {
    return {
      formulaTitle: 'Shannon Information Entropy & CSPRNG Pipeline',
      formula: 'Password Entropy (bits): H = L * log2(N) | SHA-256: 256-bit Merkle-Damgard cryptographic digest',
      methodology: 'Random values are generated using the browser native crypto.getRandomValues() Cryptographically Secure Pseudorandom Number Generator (CSPRNG). Entropy measures resilience against brute-force search attacks.',
      example: {
        title: '16-Character High-Entropy Password Generation',
        input: 'Length: 16 characters | Character Set: Uppercase, Lowercase, Numbers, Symbols (N = 94)',
        output: 'Generated Secret with 104.9 bits of Shannon entropy',
        explanation: 'Calculated as: 16 * log2(94) = 16 * 6.5546 = 104.87 bits. Testing 100 trillion guesses per second would require over 7 million years to brute force.'
      },
      faqs: [
        {
          question: 'Why does TTech use crypto.getRandomValues instead of Math.random()?',
          answer: 'Math.random() is a deterministic pseudorandom generator whose seed state can be mathematically predicted. crypto.getRandomValues() draws from operating system hardware entropy, making generated keys and passwords cryptographically unpredictable.'
        },
        {
          question: 'Can SHA-256 or MD5 hashes be decrypted back into plain text?',
          answer: 'No. Cryptographic hashes are one-way mathematical functions designed to destroy reversible information. You can verify a match by hashing an input, but the digest cannot be mathematically reversed.'
        },
        {
          question: 'What is the minimum recommended password entropy for modern security?',
          answer: 'NIST SP 800-63B recommends a minimum of 64 bits of entropy for standard online accounts and 80+ bits for privileged administrative or financial credentials.'
        }
      ],
      standardsNote: 'Compliant with NIST SP 800-63B Digital Identity Guidelines and FIPS PUB 180-4 Secure Hash Standard.'
    }
  }

  // 14. TEXT, WORDS, STRINGS & READABILITY
  if (cat === 'text-writing' || slug.includes('word') || slug.includes('character') || slug.includes('case') || slug.includes('lorem') || slug.includes('readability')) {
    return {
      formulaTitle: 'W3C Unicode Word Segmentation & Readability Index',
      formula: 'Reading Time = Word Count / 225 WPM | Speaking Time = Word Count / 140 WPM',
      methodology: 'Text is parsed across international Unicode boundaries using standard regular expression tokenizers. Word counts normalize hyphenated compound nouns, whitespace collapses, and punctuation marks.',
      example: {
        title: '1,500-Word Essay Readability Analysis',
        input: '1,500 words across 65 sentences and 8 paragraphs',
        output: 'Reading Time: 6 min 40 sec | Speaking Time: 10 min 42 sec | Character Count: ~9,375 characters',
        explanation: 'At the average silent reading rate of 225 words per minute: 1500 / 225 = 6.67 minutes (6 minutes 40 seconds).'
      },
      faqs: [
        {
          question: 'What is the average reading speed used for reading time calculations?',
          answer: 'Extensive cognitive research by Marc Brysbaert shows average silent reading speed for English-speaking adults is approximately 225 words per minute (WPM), with technical content reading at ~180-200 WPM.'
        },
        {
          question: 'Does character count include spaces or only letters?',
          answer: 'TTech displays both metrics simultaneously: Total Characters (with whitespace, required for social platforms like Twitter and SMS) and Characters without spaces (for academic publishing).'
        },
        {
          question: 'How does Title Case differ from Sentence Case?',
          answer: 'Title Case capitalizes the first letter of major words while keeping short articles, conjunctions, and prepositions (a, an, the, and, but, in, on) in lowercase. Sentence Case capitalizes only the first letter of the sentence and proper nouns.'
        }
      ],
      standardsNote: 'Follows Unicode Consortium UAX #29 Text Segmentation standards and Chicago Manual of Style capitalization rules.'
    }
  }

  // 15. BUSINESS, PROFIT MARGIN, MARKUP & BREAK-EVEN
  if (cat === 'business-tools' || slug.includes('margin') || slug.includes('markup') || slug.includes('break-even') || slug.includes('profit')) {
    return {
      formulaTitle: 'Managerial Accounting Margin & Markup Relations',
      formula: 'Gross Margin % = ((Revenue - Cost) / Revenue) * 100 | Markup % = ((Revenue - Cost) / Cost) * 100',
      methodology: 'Gross margin measures profit as a percentage of total sales price, whereas markup measures profit relative to wholesale acquisition cost. Margin can never mathematically exceed 100%, while markup has no upper ceiling.',
      example: {
        title: 'Retail Pricing & Margin Comparison',
        input: 'Wholesale Cost: $60.00 | Desired Gross Margin: 40.0%',
        output: 'Required Selling Price: $100.00 | Markup Required: 66.7% | Total Gross Profit: $40.00',
        explanation: 'Calculated as: Price = Cost / (1 - Margin) = $60 / (1 - 0.40) = $60 / 0.60 = $100.00. The corresponding markup is ($40 profit / $60 cost) * 100 = 66.67%.'
      },
      faqs: [
        {
          question: 'What is the mathematical difference between margin and markup?',
          answer: 'Margin divides gross profit by the selling price (Revenue). Markup divides gross profit by the cost of goods sold (COGS). A 50% markup on a $100 item creates a selling price of $150, which yields a 33.3% gross margin.'
        },
        {
          question: 'How do you calculate break-even point in units?',
          answer: 'Break-Even Point = Total Fixed Costs / (Selling Price per Unit - Variable Cost per Unit). The denominator is known as the unit contribution margin.'
        },
        {
          question: 'Why can profit margin never reach or exceed 100%?',
          answer: 'Because profit is revenue minus cost. Even if cost is $0, profit equals revenue, yielding ($Rev / $Rev) * 100 = 100%. A margin above 100% is mathematically impossible unless cost is negative.'
        }
      ],
      standardsNote: 'In accordance with Generally Accepted Accounting Principles (GAAP) and standard financial management principles.'
    }
  }

  // 16. GENERATORS, QR CODES & BARCODES
  if (cat === 'generators' || slug.includes('qr') || slug.includes('barcode') || slug.includes('upc') || slug.includes('ean')) {
    return {
      formulaTitle: 'ISO/IEC 18004 Symbology & Reed-Solomon Correction',
      formula: 'Error Correction Capacity: Level L (~7%), Level M (~15%), Level Q (~25%), Level H (~30%)',
      methodology: 'QR codes encode 2D binary matrices with embedded Reed-Solomon polynomial error correction codes. Higher correction levels allow codes to scan reliably even if parts are smudged, torn, or overlaid with brand logos.',
      example: {
        title: 'URL QR Code with Level M Redundancy',
        input: 'Target URL: https://ttech.bond/tools | Error Correction: Level M (15%)',
        output: 'Clean vector SVG matrix with optimal 33x33 module grid (Version 4)',
        explanation: 'Generates instant in-browser vector rendering with zero tracking redirects, fully readable on iOS and Android camera scanners.'
      },
      faqs: [
        {
          question: 'What is the optimal size to print a QR code?',
          answer: 'Use the 10:1 viewing distance rule. A QR code scanned from 10 inches away should be at least 1 inch (2.5 cm) wide. For posters scanned from 6 feet away, print the code at least 7.2 inches wide.'
        },
        {
          question: 'Do QR codes generated on TTech ever expire?',
          answer: 'No. These are static QR codes that encode your target URL or text directly into the pixel pattern. Because there are no intermediate redirect servers, the codes never expire and cannot be disabled.'
        },
        {
          question: 'Which error correction level should I select?',
          answer: 'Level M (15% recovery) is the industry standard for menus and brochures. Use Level H (30% recovery) if you plan to place a custom logo in the center or if printing on curved surfaces like bottles.'
        }
      ],
      standardsNote: 'Engineered in compliance with ISO/IEC 18004:2015 QR Code specifications and GS1 General Specifications.'
    }
  }

  // 17. EDUCATION, ACADEMIC & GPA
  if (cat === 'education' || slug.includes('gpa') || slug.includes('grade') || slug.includes('exam')) {
    return {
      formulaTitle: 'Weighted Credit-Hour Grade Point Calculation',
      formula: 'GPA = Sum(Grade Points * Course Credit Hours) / Sum(Total Credit Hours)',
      methodology: 'Standard letter grades are mapped to numerical scale points (A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0). Weighted high school scales add +0.5 for Honors courses and +1.0 for AP/IB college-level coursework.',
      example: {
        title: '15-Credit University Semester GPA Example',
        input: 'Biology (4 cr, A = 4.0), Chemistry (4 cr, B+ = 3.3), Calculus (4 cr, A- = 3.7), History (3 cr, B = 3.0)',
        output: 'Total Quality Points: 53.0 | Total Credits: 15.0 | Term GPA: 3.53',
        explanation: 'Calculated as: (4*4.0) + (4*3.3) + (4*3.7) + (3*3.0) = 16.0 + 13.2 + 14.8 + 9.0 = 53.0 quality points. 53.0 / 15 credits = 3.533 GPA.'
      },
      faqs: [
        {
          question: 'What is the difference between weighted and unweighted GPA?',
          answer: 'Unweighted GPA caps all courses at 4.0 regardless of difficulty. Weighted GPA awards extra grade points (typically up to 5.0) to reflect the increased rigor of Honors, Advanced Placement (AP), and International Baccalaureate (IB) classes.'
        },
        {
          question: 'How do you calculate the minimum score needed on a final exam?',
          answer: 'Required Score = (Target Final Grade - (Current Grade * (1 - Final Weight))) / Final Weight. For example, to maintain an 85% with an 88% current grade and a 20% final exam weight: (85 - (88 * 0.80)) / 0.20 = (85 - 70.4) / 0.20 = 73.0% required.'
        },
        {
          question: 'Does a grade of W (Withdrawal) impact your GPA?',
          answer: 'No. Official course withdrawals (W) do not calculate into GPA quality points or earned credits, though they may count toward credit completion rate minimums for financial aid.'
        }
      ],
      standardsNote: 'Adheres to US College Board grading standards and American Association of Collegiate Registrars guidelines.'
    }
  }

  // 18. PDF MERGING, SPLITTING, ORGANIZING & REMOVING PAGES
  if (slug.includes('merge') || slug.includes('split') || slug.includes('remove-pdf') || slug.includes('extract-page') || slug.includes('reorder') || slug.includes('organize')) {
    return {
      formulaTitle: 'ISO 32000-1 Cross-Reference & Page Tree Restructuring',
      formula: 'Document Stream Assembly: TargetPageTree = CopyPages(SourceDocs, [PageIndices]) -> BuildXRefTable()',
      methodology: 'PDF documents are organized as acyclic directed object graphs. When merging or extracting pages, indirect object streams, font descriptors, and content streams are re-indexed into a clean page tree catalog without rasterization, preserving full vector quality and selectable text.',
      example: {
        title: 'Multi-Document Assembly & Page Extraction Example',
        input: 'Merging Document_A.pdf (4 pages) and Document_B.pdf (6 pages), excluding blank Page 3',
        output: 'Consolidated 9-page unified PDF document with serialized linear stream indexing',
        explanation: 'Every source page dictionary is cloned in browser memory via binary ArrayBuffers. Page pointers are linked sequentially and cross-reference offsets are calculated instantaneously with zero server transmission.'
      },
      faqs: [
        {
          question: 'Does merging or splitting PDFs decrease the print quality or resolution?',
          answer: 'No. Unlike image-based tools, TTech manipulates the native binary PDF object tree directly. Vector lines, true fonts, bookmarks, and high-resolution raster images remain 100% untouched at their original DPI.'
        },
        {
          question: 'Are my private contracts and bank statements uploaded to a remote server?',
          answer: 'Never. TTech executes all PDF operations 100% inside your local web browser sandbox using WebAssembly and Web Workers. Your files are never transmitted across the network, ensuring strict HIPAA and GDPR compliance.'
        },
        {
          question: 'How do I specify non-consecutive page ranges for extraction or removal?',
          answer: 'Use comma-separated numbers and hyphens. For example, entering "1-3, 5, 8-10" will select pages 1, 2, 3, 5, 8, 9, and 10 while omitting all other unlisted pages.'
        }
      ],
      standardsNote: 'Engineered in strict accordance with ISO 32000-1:2008 Document Management — Portable Document Format specifications.'
    }
  }

  // 19. PDF COMPRESSION & STREAM OPTIMIZATION
  if (slug.includes('compress') || slug.includes('shrink-pdf')) {
    return {
      formulaTitle: 'FlateDecode Stream Compaction & Object Stream Packing',
      formula: 'Compression Savings % = ((Original File Size - Optimized File Size) / Original File Size) * 100',
      methodology: 'PDF bloat is primarily caused by uncompressed metadata dictionaries, redundant embedded font subsets, and uncompacted content streams. TTech restructures cross-reference streams using modern Cross-Reference Streams (PDF 1.5+) and FlateDecode deflate compression.',
      example: {
        title: 'Executive Contract PDF Compression Example',
        input: '18.4 MB scanned contract with high-resolution image attachments',
        output: '4.6 MB web-optimized PDF (75% file size reduction)',
        explanation: 'Unused font glyphs are culled, redundant trailer dictionaries stripped, and image stream headers compacted for seamless email dispatch.'
      },
      faqs: [
        {
          question: 'What is the difference between Extreme and Recommended PDF compression?',
          answer: 'Recommended compression removes redundant metadata, packs object streams, and retains crisp text and print fidelity. Extreme compression strips all optional author metadata and aggressively optimizes streams for maximum email attachment compatibility.'
        },
        {
          question: 'Will compressed PDFs open normally on all devices and PDF readers?',
          answer: 'Yes. Output files strictly conform to the universal ISO 32000 standard and open smoothly in Adobe Acrobat, Apple Preview, Google Chrome, Microsoft Edge, and mobile document viewers.'
        },
        {
          question: 'Can I compress password-protected PDF files?',
          answer: 'If the document has an open password, unlock it first using our PDF Unlocker tool so the browser engine can decrypt and optimize the underlying streams.'
        }
      ],
      standardsNote: 'Adheres to Adobe PDF 1.7 Stream Specifications and RFC 1951 DEFLATE Compressed Data Format standard.'
    }
  }

  // 20. PDF OCR & SEARCHABLE TEXT LAYER
  if (slug.includes('ocr') || slug.includes('searchable') || slug.includes('scan-to-pdf')) {
    return {
      formulaTitle: 'Optical Character Recognition & Invisible Glyph Overlay Logic',
      formula: 'Glyph Positioning: DrawText(RecognizedChar, Matrix[X, Y], BoundingBox) with Opacity: 0.001',
      methodology: 'Scanned paper receipts and contracts contain pure raster pixel grids without selectable typography. The OCR engine scans character contours, derives Unicode mappings, and overlays an invisible, aligned text layer directly over the original image, making every word copyable and searchable.',
      example: {
        title: 'Scanned Legal Deposition OCR Example',
        input: 'Flat TIFF scan embedded inside a 2-page non-selectable PDF',
        output: 'Fully searchable PDF with text selection, copy-paste, and Cmd+F lookup enabled',
        explanation: 'Text coordinates match original printed letter positions with sub-pixel precision, allowing instant text extraction and indexing in desktop search.'
      },
      faqs: [
        {
          question: 'What is a searchable PDF?',
          answer: 'A searchable PDF retains the authentic visual scan of your document while overlaying an invisible, synchronized text layer underneath. You see the original document while retaining the ability to search, highlight, and copy words.'
        },
        {
          question: 'Does running OCR alter the visual appearance of my document scan?',
          answer: 'No. The visual scan remains bit-for-bit identical. The OCR text layer is embedded transparently so the original signatures, stamps, and layout remain unchanged.'
        },
        {
          question: 'Can I scan paper documents directly using my smartphone camera?',
          answer: 'Yes. Our Scan to PDF tool connects to your mobile camera or desktop webcam, applies instant document perspective flattening and contrast enhancement, and generates a clean PDF.'
        }
      ],
      standardsNote: 'Compliant with ANSI/AIIM MS44-1988 Micrographic and Document Scanning Recommended Practices.'
    }
  }

  // 21. PDF SECURITY (SIGN, REDACT, PROTECT, UNLOCK)
  if (slug.includes('sign') || slug.includes('redact') || slug.includes('protect') || slug.includes('unlock')) {
    return {
      formulaTitle: 'Cryptographic Sanitization & Standard AES Security Handler',
      formula: 'Sanitization: RemoveObject(RedactedRegion) + DrawOpaqueRect(0,0,0) | Encryption: AES-256 (ISO 32000-2)',
      methodology: 'True redaction permanently excises underlying text characters and vector paths from the binary file structure rather than merely covering them with a visual mask. Electronic signatures are embedded as vector stamp annotations containing precise timestamp metadata.',
      example: {
        title: 'Financial Agreement E-Signature & SSN Redaction Example',
        input: 'Mortgage application containing visible Social Security Number and signature line',
        output: 'Permanently blacked-out SSN data stream + validated cryptographic signature stamp',
        explanation: 'Redacted data cannot be uncovered by copying or inspecting page source. E-signature is stamped cleanly with transparent vector PNG rendering.'
      },
      faqs: [
        {
          question: 'Is blacking out text with a shape the same as permanent PDF redaction?',
          answer: 'No! Putting a black box over text in basic editors leaves the underlying text extractable via copy-paste. TTech true redaction removes the underlying characters from the document content stream entirely.'
        },
        {
          question: 'Are electronic signatures created on TTech legally binding?',
          answer: 'Yes. In the United States under the ESIGN Act and UETA, and in the European Union under eIDAS, electronic signatures enjoy equal legal validity to wet-ink handwritten signatures for most commercial contracts.'
        },
        {
          question: 'Can TTech crack forgotten user passwords on locked PDFs?',
          answer: 'TTech allows stripping permission restrictions (printing, copying) from files you own. Strong user-open passwords encrypted with 128/256-bit AES require providing the valid passphrase to decrypt.'
        }
      ],
      standardsNote: 'Adheres to NIST SP 800-88 Revision 1 Guidelines for Media Sanitization and Adobe PDF Reference Section 3.5 Encryption.'
    }
  }

  // 22. OFFICE & FORMAT CONVERSIONS (WORD, EXCEL, PPT, HTML, MARKDOWN)
  if (slug.includes('word-to-pdf') || slug.includes('pdf-to-word') || slug.includes('excel-to-pdf') || slug.includes('pdf-to-excel') || slug.includes('powerpoint-to-pdf') || slug.includes('pdf-to-powerpoint') || slug.includes('html-to-pdf') || slug.includes('pdf-to-markdown')) {
    return {
      formulaTitle: 'Cross-Format Schema Translation & Tabular Parsing',
      formula: 'Schema Mapping: OpenXML/HTML AST -> Typography / Layout Grid -> ISO 32000 PDF Vector Streams',
      methodology: 'Office document formats (DOCX, XLSX, PPTX) are parsed down to their XML schema components. Headings, paragraphs, table rows, and slide layouts are translated into coordinate-exact PDF typographical structures with automatic page-wrapping and standardized margins.',
      example: {
        title: 'Spreadsheet to PDF & PDF to Excel Conversion Example',
        input: 'Quarterly financial balance sheet with 12 columns and 45 rows',
        output: 'Structured, printable PDF table and clean CSV/Excel spreadsheet',
        explanation: 'Cell boundaries and numerical data types are detected automatically, preserving data integrity without table warping.'
      },
      faqs: [
        {
          question: 'Can I edit the Word or Excel document after converting from PDF?',
          answer: 'Yes. Converted files download in standard editable formats (.docx, .xlsx, .csv, .md) that open directly in Microsoft Office, Google Workspace, LibreOffice, and modern code editors.'
        },
        {
          question: 'How does PDF to Markdown conversion help with AI and LLM prompts?',
          answer: 'PDFs contain formatting binary bloat. Converting to clean Markdown strips excess PDF tags and outputs crisp # headings, bullet points, and tables that fit efficiently into ChatGPT, Claude, and Gemini prompt context windows.'
        },
        {
          question: 'Do I need Microsoft Office installed on my computer?',
          answer: 'No. The entire conversion engine executes natively within your browser using JavaScript and WebAssembly. No third-party software or office suites are needed.'
        }
      ],
      standardsNote: 'Conforms to ISO/IEC 29500 Office Open XML (OOXML) and CommonMark Markdown specifications.'
    }
  }

  // 23. PDF/A ARCHIVAL STANDARD & REPAIR
  if (slug.includes('pdfa') || slug.includes('repair')) {
    return {
      formulaTitle: 'ISO 19005-1 (PDF/A-1b) Validation & Broken XREF Reconstruction',
      formula: 'Conformance Requirement: EmbedFonts(100%) + StripDynamicContent() + InjectOutputIntent(sRGB)',
      methodology: 'PDF/A ensures documents can be accurately reproduced decades into the future. All active content (JavaScript, audio, external font references) is eliminated, standard sRGB color spaces are mandated, and XMP metadata packets are embedded. For damaged files, the repair engine reconstructs torn cross-reference tables and recovers uncorrupted page streams.',
      example: {
        title: 'Legal Archive Standardization & Corrupt PDF Recovery Example',
        input: 'Damaged court brief with broken cross-reference trailer table',
        output: 'ISO 19005-1 compliant, fully recovered archival PDF/A document',
        explanation: 'Page dictionaries are scanned sequentially, object identifiers rebuilt, and PDF/A-1b conformance tags injected into the document catalog.'
      },
      faqs: [
        {
          question: 'What is the purpose of converting a document to PDF/A?',
          answer: 'PDF/A is the ISO standard designed specifically for digital preservation and legal archiving. Government agencies, court systems, and libraries require PDF/A to guarantee documents will open identically 50 years from now.'
        },
        {
          question: 'How does the PDF Repair tool recover corrupt documents?',
          answer: 'PDF files frequently become unreadable when download interruptions corrupt the cross-reference (XREF) table at the end of the file. Our repair engine bypasses the broken trailer, parses surviving object streams from scratch, and reconstructs a fresh, valid catalog.'
        },
        {
          question: 'Will PDF/A documents open in normal PDF readers?',
          answer: 'Yes. PDF/A is a subset of standard PDF, meaning it opens seamlessly in Adobe Acrobat, mobile browsers, and all standard document viewers with an added badge verifying archival compliance.'
        }
      ],
      standardsNote: 'Certified conformance with ISO 19005-1:2005 (PDF/A-1) Long-Term Electronic Document Preservation.'
    }
  }

  // 24. GENERAL PDF DOCUMENTS CATEGORY
  if (cat === 'pdf-documents' || slug.includes('pdf')) {
    return {
      formulaTitle: 'ISO 32000-1 Portable Document Format Specification',
      formula: 'PDF Processing Pipeline: ArrayBuffer -> PDFDocument.load() -> Transform -> PDFDocument.save()',
      methodology: 'All document operations execute client-side inside your browser sandbox. PDF byte streams are analyzed directly, manipulating vector graphics, true type typography, and page dictionaries without uploading your sensitive files to cloud servers.',
      example: {
        title: `${tool.name} Instant Execution Example`,
        input: `Document processed through ${tool.name} with custom user parameters`,
        output: 'Validated, standard-compliant output document available for instant download',
        explanation: 'Local in-memory execution guarantees zero upload delays, maximum processing speed, and 100% data privacy.'
      },
      faqs: [
        {
          question: `Is ${tool.name} safe for confidential and private documents?`,
          answer: 'Yes. All file processing happens locally in your browser memory. Your files are never uploaded to any remote server or stored in any database.'
        },
        {
          question: `Are there file size limits on ${tool.name}?`,
          answer: 'Because processing runs on your local machine hardware, you can process documents up to several hundred megabytes without artificial upload bandwidth caps.'
        },
        {
          question: `Does ${tool.name} work on Mac, Windows, Linux, and mobile?`,
          answer: 'Yes. The engine runs on modern Web Standards and is fully compatible with Chrome, Safari, Firefox, Edge, iOS Safari, and Android Chrome.'
        }
      ],
      standardsNote: 'Engineered in compliance with ISO 32000-1:2008 and W3C WebAssembly specifications.'
    }
  }

  // 25. DYNAMIC INTELLIGENT FALLBACK FOR ANY OTHER TOOL
  return {
    formulaTitle: `${tool.name} Operational Methodology`,
    formula: `Instant Client-Side Algorithm for ${tool.name}`,
    methodology: tool.longDescription || `${tool.name} provides instant in-browser execution with zero server latency. Inputs are processed locally within your secure client sandbox using modern Web APIs.`,
    example: {
      title: `${tool.name} Quick Execution Example`,
      input: `Parameters provided in the interactive ${tool.name} fields above`,
      output: 'Instant real-time calculation and validated formatted output',
      explanation: `All processing completes locally on your machine in real time without sending data across external networks.`
    },
    faqs: [
      {
        question: `How does the ${tool.name} work?`,
        answer: `Enter your parameters into the fields above. The ${tool.name} performs real-time computations directly inside your web browser, updating the output dynamically as you adjust values.`
      },
      {
        question: `Is the ${tool.name} completely free with no restrictions?`,
        answer: `Yes. Like all tools on TTech, the ${tool.name} is 100% free to use. There are no daily usage limits, hidden fees, subscriptions, or account registrations required.`
      },
      {
        question: `Is my private data secure when using the ${tool.name}?`,
        answer: `Yes. Processing runs entirely on your local device using client-side JavaScript. None of your inputs, calculations, or files are ever transmitted to or stored on our servers.`
      },
      {
        question: `Can I use ${tool.name} on mobile smartphones and tablets?`,
        answer: `Yes. ${tool.name} is fully responsive and optimized for touch interactions across iOS, iPadOS, Android, and all major desktop operating systems.`
      }
    ],
    standardsNote: 'Built in compliance with international web standards and client-side computational specifications.'
  }
}


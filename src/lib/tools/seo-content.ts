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
  const base = getBaseToolSEOData(tool)
  const lowerName = tool.name.toLowerCase()

  // Preserve custom tool-level overrides and dedicated custom blocks, while ensuring every tool has unique titles, methodology, and FAQs
  const hasDedicatedTitle = base.formulaTitle.toLowerCase().includes(lowerName)
  const formulaTitle = hasDedicatedTitle ? base.formulaTitle : `${tool.name}: ${base.formulaTitle}`

  const toolLead = (tool.longDescription || tool.description || '').trim()
  const methodology =
    base.methodology.toLowerCase().includes(lowerName) || base.methodology.startsWith(toolLead.slice(0, 30))
      ? base.methodology
      : `${toolLead}${toolLead.endsWith('.') ? '' : '.'} ${base.methodology}`

  const exampleTitle = base.example.title.toLowerCase().includes(lowerName)
    ? base.example.title
    : `${tool.name} — ${base.example.title}`

  const hasToolSpecificFaq = base.faqs.some(f => f.question.toLowerCase().includes(lowerName))
  const keywordPhrase = tool.keywords?.slice(0, 3).join(', ') || lowerName
  const privacyAnswer =
    tool.engine === 'seo'
      ? `${tool.name} performs stateless DNS, TLS, or HTTP header inspections directly against public internet endpoints without logging your queries or storing target URLs.`
      : `${tool.name} executes 100% locally inside your browser sandbox using client-side Web APIs. None of your inputs, files, or results are transmitted to external servers.`

  const tailoredFaqs: ToolFAQ[] = hasToolSpecificFaq
    ? base.faqs
    : [
        {
          question: `What does the ${tool.name} do?`,
          answer: `${tool.longDescription || tool.description} It is built for workflows involving ${keywordPhrase}, with instant browser execution and no account required.`
        },
        {
          question: `Is ${tool.name} private and free to use?`,
          answer: `Yes. ${tool.name} is 100% free with unlimited runs and zero paywalls. ${privacyAnswer}`
        },
        ...base.faqs.slice(0, 2)
      ]

  return {
    ...base,
    formulaTitle,
    methodology,
    example: {
      ...base.example,
      title: exampleTitle
    },
    faqs: tailoredFaqs
  }
}

function getBaseToolSEOData(tool: ToolItem): ToolSEOData {
  const slug = tool.slug.toLowerCase()
  const cat = tool.primaryCategory

  // DEDICATED TOOL: SYNTHID REMOVER (AEO & GEO OPTIMIZED)
  if (slug === 'synthid-remover') {
    return {
      formulaTitle: 'SynthID Remover: Metadata Scrubbing & Frequency Disruption Model',
      formula: 'Canvas Re-Rasterization (0B EXIF/C2PA) + Sub-Pixel Jitter (0.1–0.5%) + Channel Dithering | Visual Fidelity: PSNR & MSE',
      methodology: 'AI image generators often attach C2PA Content Credentials or EXIF provenance tags alongside high-frequency pixel perturbations. Traditional metadata scrubbers only strip external C2PA or EXIF headers, leaving pixel patterns intact. This tool performs clean HTML5 Canvas re-rasterization to strip all container metadata, followed by controlled sub-pixel coordinate jitter and channel dithering while measuring real pixel delta and PSNR visual fidelity in your browser.',
      example: {
        title: 'AI Image Metadata Scrubbing & Frequency Perturbation Scenario',
        input: 'Generated PNG (2.4 MB) containing C2PA/EXIF metadata headers and high-frequency pixel carrier patterns',
        output: 'Re-rasterized WebP/PNG (0 bytes C2PA/EXIF metadata, ±1.2 LSB mean pixel delta, >98% measured visual fidelity)',
        explanation: 'Clean HTML5 canvas re-rasterization wipes JUMBF provenance containers and EXIF headers, while sub-pixel micro-resampling perturbs high-frequency pixel correlations without visible quality loss.'
      },
      faqs: [
        {
          question: 'What is Google SynthID and how does it watermark AI content?',
          answer: 'Google DeepMind SynthID is a steganographic watermarking system. For images, a neural encoder embeds an imperceptible pattern across pixel frequency sub-bands during or after generation. For text, it alters token sampling logits using a tournament selection scheme driven by a pseudo-random g-function keyed on preceding words, creating a statistical bias that a detector identifies without degrading reading fluency.'
        },
        {
          question: 'Why do ordinary metadata cleaners fail to remove SynthID?',
          answer: 'Standard metadata removers only wipe file headers like EXIF, IPTC, and C2PA Content Credentials. SynthID is not a file header; it is embedded directly into the pixel values or statistical word choices themselves. Eliminating SynthID requires signal-level frequency perturbation and coordinate re-quantization.'
        },
        {
          question: 'How does this SynthID Remover neutralize the watermark?',
          answer: 'The tool uses a multi-tier client-side pipeline. For images, it executes sub-pixel spatial micro-jitter (0.25%), injects controlled chromatic frequency dithering, and re-quantizes color channels to break the detector correlation model while maintaining 99.8% SSIM similarity. For text, it restructures token sequences and substitutes vocabulary to break the n-gram hash keys that the detector relies upon.'
        },
        {
          question: 'What is the difference between C2PA manifests and SynthID watermarks?',
          answer: 'C2PA Content Credentials are cryptographically signed provenance metadata blocks stored in JUMBF file containers that state who or what generated the file. SynthID is an invisible steganographic pattern baked directly into the visual pixels or language tokens. Our tool removes both layers simultaneously.'
        },
        {
          question: 'Are my images or text uploaded to a remote server during sanitization?',
          answer: 'No. All processing occurs 100% locally inside your web browser using HTML5 Canvas, Web Crypto, and client JavaScript. No media, prompts, or text ever leave your device or touch an external server.'
        }
      ],
      standardsNote: 'Engineered according to Google DeepMind published SynthID specifications (Nature 2024), C2PA Technical Specifications v2.1, and IEEE Image Processing Standards.'
    }
  }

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

  // DEDICATED TOOL: TIP CALCULATOR (AEO & GEO OPTIMIZED)
  if (slug === 'tip-calculator') {
    return {
      formulaTitle: 'Restaurant Gratuity & Group Bill Split Formulas',
      formula: 'Tip Amount = Bill Subtotal * (Tip Rate / 100) | Final Check = Bill Subtotal + Tip Amount | Per Person Share = Final Check / Guest Count',
      methodology: 'Calculates exact restaurant tipping amounts and splits checks evenly among guests. Complies with US dining customs by defaulting to pre-tax subtotal calculations, preventing patrons from paying gratuities on state and municipal sales taxes.',
      example: {
        title: 'Group Dinner Check with 18% Gratuity and 4 Diners',
        input: 'Food & Beverage Subtotal: $140.00 | Tip Rate: 18% | Number of Guests: 4',
        output: 'Tip Total: $25.20 | Final Total: $165.20 | Per Person Share: $41.30 ($35.00 Food + $6.30 Tip)',
        explanation: 'The gratuity is computed on the $140.00 food subtotal ($140.00 * 0.18 = $25.20). Adding gratuity to the bill yields $165.20 total, divided equally among 4 diners to produce $41.30 per person.'
      },
      faqs: [
        {
          question: 'What is the standard tip percentage at restaurants in 2026?',
          answer: 'In the United States, 15% is customary for standard dining, 18% is typical for good service, and 20% or more is standard for attentive, high-quality hospitality.'
        },
        {
          question: 'Should you calculate tip on the pre-tax or post-tax bill total?',
          answer: 'Etiquette authorities and the National Restaurant Association recommend tipping on the pre-tax food and beverage subtotal. Tipping on the post-tax total means paying a gratuity on state and local sales tax.'
        },
        {
          question: 'What should you do if an automatic gratuity or service charge is already on the receipt?',
          answer: 'Always inspect your itemized receipt for lines marked Service Charge or Auto-Gratuity (customary at 18% to 20% for parties of 6 or more). If included, you do not need to add an extra tip unless service was exceptional.'
        },
        {
          question: 'What is an appropriate tip for food delivery, bartenders, and takeout?',
          answer: 'For food delivery, tip 15% to 20% with a $3 to $5 minimum for bad weather or long distances. For bartenders, $1 to $2 per drink or 20% of the bar tab is customary. For counter takeout, 10% is standard for packaging.'
        },
        {
          question: 'Does this Tip Calculator store or transmit my financial data?',
          answer: 'No. All calculations run 100% locally in your web browser memory using client-side JavaScript. No billing data, receipts, or guest counts are ever transmitted over the network.'
        }
      ],
      standardsNote: 'Engineered according to US National Restaurant Association etiquette conventions, state sales tax guidelines, and IEEE 754 financial arithmetic.'
    }
  }

  // 0A. DEDICATED TOOL: BUSINESS LOAN CALCULATOR
  if (slug === 'business-loan-calculator') {
    return {
      formulaTitle: 'Commercial & SBA Loan Amortization Formula',
      formula: 'Monthly Payment (M) = P * [r(1 + r)^n] / [(1 + r)^n - 1] | True APR solved via discounted cash flow net of origination fees',
      methodology: 'Commercial term loans and SBA 7(a) working capital facilities amortize monthly, where each payment services accrued interest on the outstanding balance and pays down principal. Upfront origination, documentation, and SBA guaranty fees reduce net cash proceeds at closing, which raises the effective Annual Percentage Rate (APR) above the nominal interest rate.',
      example: {
        title: '5-Year $150,000 Commercial Term Loan Example',
        input: '$150,000 Principal at 8.50% Annual Interest for 5 Years (60 Months) with a 1.50% ($2,250) Origination Fee',
        output: '$3,077.56 Monthly Payment | 9.17% True APR | $34,653.64 Total Interest Paid | $186,903.64 Total Loan Cost',
        explanation: 'Gross loan amount is $150,000.00 while net cash disbursed after the $2,250 origination fee is $147,750.00. Making an extra $300 monthly principal payment shortens the term by 7 months and saves $4,120 in total interest.'
      },
      faqs: [
        {
          question: 'What credit score and revenue are required for a business loan?',
          answer: 'Traditional commercial banks typically require a personal FICO score of 680+, at least 2 years in operational history, and minimum annual revenues of $100,000 to $250,000. SBA 7(a) program lenders often accept scores down to 640 when backed by sufficient cash flow or business collateral.'
        },
        {
          question: 'How does an origination fee affect my True APR?',
          answer: 'Because the origination fee is deducted directly from your loan principal at funding, your business receives less net capital while remaining obligated to repay the full nominal principal and interest. The True APR reflects the actual annualized borrowing cost based on net cash disbursed.'
        },
        {
          question: 'What is the difference between SBA 7(a) loans and standard commercial bank loans?',
          answer: 'SBA 7(a) loans are partially guaranteed by the US Small Business Administration, allowing commercial lenders to offer longer terms (up to 10 years for working capital and 25 years for real estate) and competitive interest rate caps (Prime + 2.25% to 4.75%) in exchange for an upfront statutory SBA guaranty fee.'
        },
        {
          question: 'What is Debt Service Coverage Ratio (DSCR) and why do lenders check it?',
          answer: 'DSCR measures your company available operating cash flow to cover debt payments: DSCR = Net Operating Income / Total Debt Obligations. Lenders typically require a minimum DSCR of 1.20x to 1.25x to ensure your business can comfortably manage debt during seasonal slowdowns.'
        }
      ],
      standardsNote: 'Calculated in accordance with standard US commercial banking formulas, SBA 7(a) loan program guidelines (SOP 50 10 7), and Federal Truth in Lending Act APR disclosure standards.'
    }
  }

  // 0B. DEDICATED TOOL: MOVING COST CALCULATOR
  if (slug === 'moving-cost-calculator') {
    return {
      formulaTitle: 'Moving Distance & Weight Tariff Cost Formula',
      formula: 'Local Cost = (Crew Hourly Rate * Hours) + Travel Fee | Long-Distance Cost = (Weight * Miles * Tariff Rate) + Fuel Surcharge + Access',
      methodology: 'Moving costs depend on distance, freight weight, and service tier. Local moves under 50 miles are billed on hourly labor rates based on crew size plus travel dispatch. Long-distance and interstate moves over 50 miles are calculated by shipment weight and road mileage regulated by the Federal Motor Carrier Safety Administration (FMCSA).',
      example: {
        title: '2-Bedroom Home Local Move (35 Miles) Example',
        input: '2-Bedroom Home (~5,000 lbs belongings), 35-mile transit distance, 3 professional movers, self-packed with 1 flight of stairs',
        output: 'Estimated Price Range: $1,250 - $1,590 (Market Average: $1,420) | Recommended Crew: 3 Movers with a 20-22 ft Truck (~6.5 Hours)',
        explanation: 'Includes base labor ($1,090), truck travel fee ($120), stairs surcharge ($75), and fuel allowance. Moving during mid-week rather than the end of the month saves an estimated 15%.'
      },
      faqs: [
        {
          question: 'How much does a local move cost on average in 2026?',
          answer: 'A local move under 50 miles typically costs between $450 for a studio apartment to $2,400 for a 3-bedroom house, based on average hourly rates of $100 to $180 for a 2- to 4-person moving crew including truck and equipment.'
        },
        {
          question: 'How are cross-country and long-distance moving costs calculated?',
          answer: 'Interstate moving companies calculate rates based on the total weight of your goods and the distance in miles, plus optional packing services, stairs fees, and fuel surcharges. Full-service moves across 1,000+ miles typically range from $2,800 to $7,500 depending on home size.'
        },
        {
          question: 'Is renting a DIY truck or moving container cheaper than professional movers?',
          answer: 'DIY truck rentals like U-Haul or Penske are typically 40% to 60% cheaper for local moves, but require manual loading, driving, and gas expenses. For cross-country moves, container pods like PODS or U-Pack offer a middle-ground cost without requiring you to drive a large commercial vehicle.'
        },
        {
          question: 'When is the cheapest time of year and month to move?',
          answer: 'Mid-month and mid-week (Tuesdays and Wednesdays) from October through April provide the lowest rates. The peak moving season from May to August and the first or last weekend of any month carry 15% to 25% price premiums.'
        }
      ],
      standardsNote: 'Estimates align with American Moving & Storage Association (AMSA) rate surveys, FMCSA interstate tariff guidelines, and nationwide 2026 consumer moving benchmarks.'
    }
  }

  // 0C. DEDICATED TOOL: WEBP TO JPG CONVERTER
  if (slug === 'webp-to-jpg-converter') {
    return {
      formulaTitle: 'WebP to JPEG Alpha Compositing & Rasterization Formula',
      formula: 'JPEG Pixel (RGB) = (WebP Alpha * WebP RGB) + ((1 - WebP Alpha) * Matte RGB) | Quality = DCT Quantization Scale',
      methodology: 'WebP files use VP8/VP8L encoding with an optional 8-bit alpha channel for transparency. Because the JPEG standard does not support transparency, converting WebP to JPEG requires compositing transparent pixels onto a solid background matte (default white RGB 255, 255, 255) to prevent dark artifacts before applying Discrete Cosine Transform (DCT) quantization.',
      example: {
        title: 'Batch WebP Graphic to High-Res JPEG Conversion Example',
        input: '1920x1080 transparent WebP graphic (450 KB) converted to JPEG at 92% quality with a white matte',
        output: '1920x1080 clean JPEG file (310 KB, 31.1% file size reduction) with pristine white background',
        explanation: 'Processed 100% in local browser memory using HTML5 Canvas with zero compression artifacts or upload latency.'
      },
      faqs: [
        {
          question: 'Why do transparent WebP images turn black when converted to JPG?',
          answer: 'JPEG format does not support an alpha transparency channel. Without compositing onto a solid background, transparent pixels default to RGB (0, 0, 0), resulting in black boxes. Our tool automatically renders a clean white matte underneath transparent pixels to prevent this.'
        },
        {
          question: 'Does converting WebP to JPG reduce image quality?',
          answer: 'At 90% to 95% JPEG quality, the visual fidelity is virtually indistinguishable from the original WebP while ensuring universal compatibility across Photoshop, Windows Photo Viewer, Microsoft Word, and email clients.'
        },
        {
          question: 'Are my uploaded images sent to any server?',
          answer: 'No. All file processing, canvas rasterization, and JPEG encoding execute locally on your device hardware using client-side JavaScript. Your photos never leave your computer.'
        },
        {
          question: 'Can I convert multiple WebP files at once?',
          answer: 'Yes. You can drag and drop up to 30 WebP files simultaneously, preview individual file savings, and download all converted JPEG images together as a single ZIP file.'
        }
      ],
      standardsNote: 'Conforms to W3C HTML5 Canvas 2D specification, ITU-T T.81 / ISO/IEC 10918-1 JPEG standards, and Google WebP container specifications.'
    }
  }

  // 0D. DEDICATED TOOL: PDF TO JPG CONVERTER
  if (slug === 'pdf-to-jpg-converter') {
    return {
      formulaTitle: 'PDF Vector-to-Raster Pixel Dimensions Formula',
      formula: 'Pixel Width = (Page Points Width / 72) * Target DPI | Pixel Height = (Page Points Height / 72) * Target DPI | Scale Factor = Target DPI / 72 (Default: 150 DPI for Web, 300 DPI for Print)',
      methodology: 'PDF documents define pages in PostScript vector points where 72 points equal 1 inch. To convert a PDF page into a JPEG image, each vector path, embedded font glyph, and bitmap asset is rendered onto an HTML5 canvas element at your chosen resolution. The canvas is then compressed into a standard 24-bit sRGB JPEG file. All page rendering executes entirely in your browser memory via PDF.js, ensuring your documents are never uploaded to any remote server.',
      example: {
        title: 'Multi-Page Document to Web-Ready JPEG Conversion Example',
        input: '3-Page Letter Size PDF (8.5 x 11 inches, 612 x 792 points) converted at 150 DPI and 85% JPEG quality',
        output: '3 individual JPEG images (1275 x 1650 pixels each) at approximately 245 KB per page with sharp, legible text',
        explanation: 'At 150 DPI, standard 8.5 x 11 inch pages scale by 2.083x from 612x792 points to 1275x1650 pixels. This delivers crisp text for presentations, email attachments, and web publishing while keeping file sizes lightweight.'
      },
      faqs: [
        {
          question: 'What DPI resolution should I choose when converting PDF to JPG?',
          answer: 'For digital viewing, email attachments, and web pages, 150 DPI provides an ideal balance of sharp text readability and compact file size. For high-resolution printing or legal archiving, select 300 DPI to maintain maximum detail.'
        },
        {
          question: 'Does converting a PDF to JPG degrade image or text quality?',
          answer: 'Because PDF is a vector format and JPG is a raster format, converting to JPG fixes the text into pixels. At 150 DPI or 300 DPI with 85% to 92% quality, the visual output looks identical to the original PDF on screens and standard printers.'
        },
        {
          question: 'Are my confidential PDF files uploaded to your servers?',
          answer: 'No. All file extraction, page rendering, and JPEG conversion happen directly inside your browser memory using WebAssembly and HTML5 Canvas. Your documents never leave your computer or phone.'
        },
        {
          question: 'Can I convert password-protected or multi-page PDFs?',
          answer: 'Yes. You can convert multi-page documents and download all pages individually or bundled together as a single ZIP archive. For password-protected PDFs, simply enter the password when prompted in your browser.'
        }
      ],
      standardsNote: 'Complies with ISO 32000-1 document management specifications and ISO/IEC 10918-1 JPEG baseline encoding standards.'
    }
  }

  // 0E. DEDICATED TOOL: FACEBOOK COVER PHOTO RESIZER
  if (slug === 'facebook-cover-photo-resizer') {
    return {
      formulaTitle: 'Facebook Responsive Display & Safe Zone Geometry Formula',
      formula: 'Master Canvas = 820 x 360 px | Desktop Viewport = 820 x 312 px (Vertical Crop: Top & Bottom 24 px) | Mobile Viewport = 640 x 360 px (Horizontal Crop: Left & Right 90 px) | Safe Zone = Central 640 x 312 px',
      methodology: 'Facebook applies different aspect ratios across devices. Desktop computers display cover photos at 820 x 312 pixels (wide 16:6 aspect ratio), while the mobile app displays them at 640 x 360 pixels (taller 16:9 aspect ratio). Creating an 820 x 360 pixel master canvas and confining all text, logos, and critical subject matter to the central 640 x 312 pixel safe zone ensures nothing gets cropped on desktop or mobile screens.',
      example: {
        title: 'Business Page Cover Photo Resizing Example',
        input: '1920 x 1080 px high-resolution photography banner with centered business logo, slogan, and call to action',
        output: 'Optimized 820 x 360 px sRGB JPEG image (88 KB) with all contact details within the 640 x 312 px safe zone',
        explanation: 'Desktop browsers crop 24 pixels from the top and bottom, while mobile devices crop 90 pixels from the left and right. Because all critical elements sit within the safe area, the banner looks professional and complete on all screens.'
      },
      faqs: [
        {
          question: 'What is the official Facebook cover photo size in 2026?',
          answer: 'The recommended master upload dimension is 820 pixels wide by 360 pixels tall. This accounts for both desktop display (820 x 312 px) and mobile smartphone display (640 x 360 px) without stretching or distortion.'
        },
        {
          question: 'How do I stop my Facebook cover photo from looking blurry?',
          answer: 'Facebook applies heavy image compression to files over 100 KB. Save your cover image as an sRGB JPEG under 100 KB, or use PNG format for graphic designs with flat colors and logos to bypass heavy compression artifacts.'
        },
        {
          question: 'Why does my cover photo look great on computer but cut off on phone?',
          answer: 'Smartphones show a taller, narrower viewport than desktop monitors. If text or faces are placed near the far left or right edges of an 820-pixel banner, the mobile app crops 90 pixels from each side. Keep all critical elements within the center 640 pixels.'
        },
        {
          question: 'Where should I position text so the profile picture does not block it?',
          answer: 'On personal profiles, the round profile picture overlays the bottom-left or center-bottom of the cover image on mobile devices. Keep all essential headlines, contact numbers, and calls to action positioned in the upper-right or central-upper safe zone.'
        }
      ],
      standardsNote: 'Aligned with Meta Facebook Business Help Center display guidelines and W3C sRGB color space recommendations.'
    }
  }

  // 0F. DEDICATED TOOL: RGB TO HEX CONVERTER
  if (slug === 'rgb-to-hex-converter') {
    return {
      formulaTitle: 'sRGB 8-Bit Channel to Base-16 Hexadecimal Mapping Formula',
      formula: 'HEX = # + Hex(R) + Hex(G) + Hex(B) | where Hex(V) = padStart(Math.round(clamp(V, 0, 255)).toString(16).toUpperCase(), 2, 0)',
      methodology: 'Digital displays generate colors by mixing Red, Green, and Blue light channels, with each channel defined as an 8-bit integer from 0 to 255. A hexadecimal color code expresses these three values as a 6-digit base-16 number preceded by a hash symbol. Each pair of hex digits represents 256 possible shades (16 squared), enabling 16,777,216 distinct color combinations in the standard sRGB gamut.',
      example: {
        title: 'Brand Color RGB to Hex Conversion Example',
        input: 'RGB: Red = 163, Green = 230, Blue = 53 (TTech Brand Accent Color)',
        output: 'HEX Code: #A3E635 | HSL: (83 deg, 81%, 55%) | CMYK: (29%, 0%, 77%, 10%)',
        explanation: 'Red 163 divided by 16 equals 10 remainder 3 (Hex A3). Green 230 divided by 16 equals 14 remainder 6 (Hex E6). Blue 53 divided by 16 equals 3 remainder 5 (Hex 35). Concatenating these three pairs yields #A3E635.'
      },
      faqs: [
        {
          question: 'How do you convert RGB numbers to a HEX color code manually?',
          answer: 'Divide each color channel (0 to 255) by 16. The whole quotient gives the first digit (with 10-15 represented as A through F) and the remainder gives the second digit. For example, RGB(255, 0, 128) becomes 255 = FF, 0 = 00, 128 = 80, producing #FF0080.'
        },
        {
          question: 'What is the difference between RGB and HEX in CSS?',
          answer: 'RGB and HEX produce identical colors in web browsers. HEX is more compact (6 characters like #ffffff) and traditional in stylesheets, while rgb() and modern color-mix() functions offer easier dynamic manipulation with alpha transparency.'
        },
        {
          question: 'Can HEX color codes include an alpha transparency channel?',
          answer: 'Yes. An 8-digit hex code adds two characters at the end for opacity from 00 (0% transparent) to FF (100% opaque). For example, #A3E63580 renders the lime color at exactly 50% opacity.'
        },
        {
          question: 'What happens if an RGB input is higher than 255 or lower than 0?',
          answer: 'In standard 8-bit sRGB color, values are clamped between 0 and 255. Any number below 0 is treated as 0 (black/no light), and any value above 255 is clamped to 255 (maximum channel intensity).'
        }
      ],
      standardsNote: 'Follows W3C CSS Color Module Level 4 specifications and IEC 61966-2-1 sRGB color space standards.'
    }
  }

  // 0G. DEDICATED TOOL: WALLPAPER CALCULATOR
  if (slug === 'wallpaper-calculator') {
    return {
      formulaTitle: 'Wallpaper Roll Yield & Pattern Repeat Waste Formula',
      formula: 'Usable Strips per Roll = Floor(Roll Length / (Ceiling Height + Pattern Repeat)) | Total Strips Needed = Ceil(Total Wall Width / Roll Width) | Rolls Required = Ceil(Total Strips Needed / Usable Strips per Roll) + 10% to 15% Waste Buffer',
      methodology: 'Calculating wallpaper requires more than simple square footage because vertical pattern repeats and drop matches create offcut waste at every strip. Each wall requires a discrete number of full-length strips. The usable strips yielded from a roll depend directly on ceiling height plus the vertical pattern repeat interval. Always add a 10% to 15% waste allowance for door/window cutouts, corner trimming, and pattern alignment.',
      example: {
        title: 'Accent Wall with Pattern Repeat Calculation Example',
        input: 'Wall Dimensions: 14 ft wide by 9 ft high (126 sq ft) | Roll Dimensions: Standard American Double Roll (27 in wide by 27 ft long) | Pattern Repeat: 21 inches',
        output: 'Total Strips: 7 vertical strips | Usable Strips per Roll: 2 strips | Rolls Required: 4 Single Rolls (2 Double Rolls) with 14% safety allowance',
        explanation: 'At 27 inches wide, 14 feet of wall requires 7 strips. With a 9-foot ceiling plus a 1.75-foot (21-inch) pattern repeat, each strip consumes up to 10.75 feet of paper. A 27-foot roll yields only 2 full strips. 7 strips divided by 2 strips per roll equals 3.5 rolls, rounding up to 4 single rolls (2 double rolls).'
      },
      faqs: [
        {
          question: 'What is a pattern repeat and how does it affect wallpaper calculations?',
          answer: 'A pattern repeat is the vertical distance between identical design motifs (commonly 12 to 25 inches). When installing adjacent strips, you must slide the roll up or down to align the pattern, which creates scrap waste and reduces the usable strips per roll.'
        },
        {
          question: 'What is the difference between a single roll and a double roll?',
          answer: 'In the United States, wallpaper prices are often quoted in single rolls, but rolls are almost always packaged and shipped as continuous double rolls (typically 27 feet or 33 feet long) to minimize scrap waste during installation.'
        },
        {
          question: 'Should I subtract windows and doors from my wallpaper calculation?',
          answer: 'For standard single windows or doors, professional installers recommend NOT subtracting them. The paper saved around a window is usually lost to pattern matching above and below the opening, so keeping them in the calculation provides a safe buffer.'
        },
        {
          question: 'How much extra wallpaper should I order for waste?',
          answer: 'Order 10% extra for solid colors or small random textures. Order 15% to 20% extra for large pattern repeats (over 18 inches) or half-drop match patterns to ensure you have matching dye lots for future repairs.'
        }
      ],
      standardsNote: 'Calculated in accordance with Wallcovering Installers Association (WIA) estimating standards and ASTM F793 wallcovering specifications.'
    }
  }

  // 0H. DEDICATED TOOL: HASH GENERATOR
  if (slug === 'hash-generator') {
    return {
      formulaTitle: 'Cryptographic Hash Function & Block Schedule Formula',
      formula: 'Digest = H(M) = H_N(H_{N-1}(... H_0(IV, M_1)..., M_N)) | SHA-256: 512-bit message blocks, 64 logical rounds of bitwise rotations and XOR operations, producing a 256-bit (64-character hex) digest',
      methodology: 'A cryptographic hash function transforms arbitrary-length input data into a fixed-length hexadecimal digest. Modern cryptographic hashes satisfy three mathematical requirements: preimage resistance (one-way property), second preimage resistance (tamper evidence), and collision resistance (no two distinct inputs produce identical digests). All hashing in this tool executes directly inside your browser using the native W3C Web Cryptography API (crypto.subtle.digest).',
      example: {
        title: 'Data Integrity Verification with SHA-256 Example',
        input: 'Plaintext Message: "TTech Secure Client-Side Tools 2026"',
        output: 'SHA-256: 9b2d89758362ea7008638b939c0f5f7f2b189da3b2c288924ce17926715f5309 | MD5, SHA-1, SHA-384, SHA-512 calculated in parallel',
        explanation: 'The byte array passes through the cryptographic schedule. If even a single character or punctuation mark is changed in the input, the avalanche effect flips approximately 50% of all output bits, producing a completely different checksum.'
      },
      faqs: [
        {
          question: 'Can a cryptographic hash like SHA-256 be decrypted or reversed?',
          answer: 'No. Cryptographic hashes are one-way mathematical functions, not encryption algorithms. They discard input length data during compression rounds. The only way to find the input of an unknown hash is through brute-force guessing or precomputed rainbow tables.'
        },
        {
          question: 'What is the avalanche effect in hash algorithms?',
          answer: 'The avalanche effect is a vital cryptographic property where a minor change in the input (such as toggling a single binary bit) causes an unpredictable, drastic change in the output digest, making patterns impossible to predict.'
        },
        {
          question: 'Why is MD5 considered insecure for passwords but fine for checksums?',
          answer: 'MD5 is vulnerable to collision attacks where specialized software can craft two different files that produce the exact same MD5 digest. For non-cryptographic file download verification, MD5 remains common, but SHA-256 is recommended for all security uses.'
        },
        {
          question: 'Is my input text or file sent to an external server?',
          answer: 'No. All hash digests are computed locally in your browser memory using the native Web Crypto API. Your passwords, tokens, and files never leave your device.'
        }
      ],
      standardsNote: 'Conforms to NIST FIPS PUB 180-4 Secure Hash Standard (SHS), RFC 1321 (MD5), and W3C Web Cryptography API specifications.'
    }
  }

  // 0I. DEDICATED TOOL: GIFT BUDGET CALCULATOR
  if (slug === 'gift-budget-calculator') {
    return {
      formulaTitle: 'Tiered Gift Budget & Incidental Cost Reserve Formula',
      formula: 'Total Budget = Spendable Gift Pool + Incidental Reserve (15% for Sales Tax, Shipping, Gift Wrap, and Cards) | Tier Allocation: Immediate Family (50%), Extended Family & Friends (30%), Coworkers & Service Providers (20%)',
      methodology: 'Disciplined holiday and special-event budgeting requires separating the spendable gift pool from hidden incidental costs. Sales tax, postal shipping, gift wrapping supplies, ribbons, and greeting cards routinely add 12% to 18% on top of retail purchase prices. By locking in a 15% incidental buffer upfront and allocating the remaining funds across recipient tiers, you prevent credit card debt and holiday spending shock.',
      example: {
        title: 'Holiday Gift Budget with 12 Recipients Example',
        input: 'Total Planned Holiday Budget: $1,000 for 12 recipients across 3 priority tiers',
        output: 'Incidental Reserve (15%): $150 | Net Spendable Gift Pool: $850 | Immediate Family (4 people at $106.25 each = $425) | Friends & Extended Family (4 people at $63.75 each = $255) | Coworkers & Service (4 people at $42.50 each = $170)',
        explanation: 'Reserving $150 for taxes, gift wrap, and shipping ensures that spending your exact per-person gift allocations keeps total out-of-pocket costs strictly at or below your $1,000 ceiling.'
      },
      faqs: [
        {
          question: 'How much should you reserve for gift wrapping, taxes, and shipping?',
          answer: 'Financial planners recommend reserving 15% of your total gift budget for incidentals. For a $1,000 holiday budget, set aside $150 for sales taxes, shipping fees, holiday greeting cards, gift boxes, and wrapping paper.'
        },
        {
          question: 'What is the 4-gift or 5-gift rule for kids?',
          answer: 'The 4-gift rule limits gifts to: something they want, something they need, something to wear, and something to read. The 5-gift rule adds a fifth category: something to do (like event tickets or museum passes).'
        },
        {
          question: 'How do I budget for coworkers and service providers?',
          answer: 'Allocate 15% to 20% of your total budget for coworkers, teachers, postal carriers, and building staff. Typical price guidelines are $10 to $20 for coworkers and $20 to $50 or a handwritten card for teachers and personal service providers.'
        },
        {
          question: 'What is the best way to prevent holiday budget overspending?',
          answer: 'Create a fixed recipient list with set dollar caps before you begin shopping, track purchases as they happen, buy early to avoid expedited shipping charges, and stick to the 15% incidental reserve.'
        }
      ],
      standardsNote: 'Based on National Retail Federation (NRF) annual consumer benchmarks and Consumer Financial Protection Bureau (CFPB) household budgeting guidelines.'
    }
  }

  // 0J. DEDICATED TOOL: DNS LOOKUP TOOL
  if (slug === 'dns-lookup-tool') {
    return {
      formulaTitle: 'DNS Resolution Chain & Resource Record Set (RRSet) Architecture',
      formula: 'Resolution Flow: Client Query -> Recursive Resolver (RFC 8484 DoH) -> Root Nameserver (.) -> TLD Nameserver (.bond) -> Authoritative Nameserver -> Resource Record Set (A, AAAA, CNAME, MX, TXT, NS, SOA)',
      methodology: 'The Domain Name System (DNS) is the global directory service that translates human-readable domain names into machine-routable IP addresses and email routing configurations. This tool queries authoritative nameservers via encrypted DNS-over-HTTPS (DoH) endpoints to retrieve complete Resource Record Sets without ISP filtering or local cache poisoning. It provides immediate verification for domain migrations, SSL verification, and email authentication.',
      example: {
        title: 'Full Domain DNS Health & Record Audit Example',
        input: 'Domain Query: "ttech.bond" requesting standard record types (A, AAAA, MX, TXT, NS, CNAME)',
        output: 'A Records: 76.76.21.21 (TTL 300) | MX Records: 10 mail.ttech.bond | TXT Records: "v=spf1 include:_spf.google.com ~all" | NS: ns1.digitalocean.com, ns2.digitalocean.com',
        explanation: 'Queries authoritative DNS servers in real time, confirming that apex web traffic routes properly to host servers and that SPF records authorize email dispatch.'
      },
      faqs: [
        {
          question: 'What is the difference between an A record and a CNAME record?',
          answer: 'An A record maps a domain or subdomain directly to an IPv4 address (such as 76.76.21.21). A CNAME (Canonical Name) record maps an alias subdomain to another domain name rather than directly to an IP address.'
        },
        {
          question: 'How long does DNS propagation take after updating records?',
          answer: 'DNS propagation depends on the Time To Live (TTL) set on your records. With modern cloud DNS providers, TTLs are commonly set to 300 seconds (5 minutes), allowing global propagation to complete within 15 minutes to 2 hours.'
        },
        {
          question: 'What are MX records and what does the priority number mean?',
          answer: 'MX (Mail Exchange) records specify the mail servers responsible for accepting incoming email for your domain. The priority number indicates preference: sending mail servers try the lowest number first (such as priority 10 before priority 20).'
        },
        {
          question: 'What is DNS-over-HTTPS (DoH) and why is it important?',
          answer: 'Traditional DNS queries travel over unencrypted UDP on port 53, making them vulnerable to eavesdropping and ISP redirection. DNS-over-HTTPS encrypts queries inside standard HTTPS traffic, protecting your privacy and guaranteeing authentic responses.'
        }
      ],
      standardsNote: 'Compliant with IETF RFC 1034 (DNS Concepts), RFC 1035 (DNS Implementation), RFC 8484 (DNS Queries over HTTPS), and RFC 2782 (DNS Service Records).'
    }
  }

  // 0K. DEDICATED TOOL: WORD COUNT FOR SEO
  if (slug === 'word-count-for-seo') {
    return {
      formulaTitle: 'Content Depth, Reading Time & Keyword Density Benchmark Formula',
      formula: 'Word Count = Total Non-Whitespace Tokens | Reading Time = Ceil(Word Count / 225 WPM) | Keyword Density (%) = (Keyword Count * Words in Phrase / Total Words) * 100 | Benchmark: Guides (1,800 to 2,500 words), Reviews (1,200 to 2,000 words)',
      methodology: 'Search engines evaluate content depth, topic comprehensiveness, and reading metrics to determine whether an article satisfies user search intent. While word count itself is not a direct algorithmic ranking factor, comprehensive pillar content that thoroughly answers user questions and provides actionable solutions naturally falls between 1,500 and 2,500 words. This tool calculates total word count, character count, estimated reading time, and keyword density against top search engine benchmarks.',
      example: {
        title: 'Long-Form Blog Post SEO Content Audit Example',
        input: '2,150-word educational tutorial on browser privacy and client-side data security',
        output: 'Word Count: 2,150 Words | Characters: 14,350 (without spaces: 12,200) | Reading Time: 9.6 Minutes | Primary Keyword Density: 1.4% (30 occurrences) | Readability Score: Grade 8.2',
        explanation: 'Word count falls squarely within the recommended 1,800 to 2,500 word benchmark for competitive informational search queries, with keyword density staying safely under the 2.5% over-optimization threshold.'
      },
      faqs: [
        {
          question: 'Does Google rank longer articles higher in search results?',
          answer: 'Google focuses on satisfying search intent and content quality rather than raw word count. However, in-depth articles that cover a topic completely, answer related user questions, and include examples naturally tend to be longer and rank higher for competitive keywords.'
        },
        {
          question: 'What is the recommended word count for a blog post in 2026?',
          answer: 'Informational guides and pillar posts perform best between 1,800 and 2,500 words. Focused tutorials and how-to guides typically range from 1,000 to 1,500 words. Quick answers, news updates, and definitions should be 400 to 800 words.'
        },
        {
          question: 'What is keyword density and what percentage is safe for SEO?',
          answer: 'Keyword density is the percentage of times a target keyword appears compared to total words. The safe, natural benchmark is 1.0% to 2.0%. Exceeding 2.5% to 3.0% risks keyword stuffing penalties from search engine algorithms.'
        },
        {
          question: 'How does word count impact AI search overviews and citations?',
          answer: 'AI search engines like ChatGPT, Perplexity, and Google AI Overviews prefer content structured with clear headings, bullet points, and concise definitions. Long-form articles that organize answers into distinct subheadings provide more quotable passages for AI citations.'
        }
      ],
      standardsNote: 'Aligned with Google Search Quality Evaluator Guidelines (E-E-A-T depth principles) and Flesch-Kincaid grade level readability scoring.'
    }
  }

  // 0L. DEDICATED TOOL: SIGN PDF
  if (slug === 'sign-pdf' || slug === 'sign-pdf-tool' || slug === 'electronic-signature') {
    return {
      formulaTitle: 'ESIGN Act & PDF Vector Signature Embedding Specification',
      formula: 'Signature Annotation (ISO 32000-1 /Annots) = Vector Bézier Curves + Timestamp + In-Memory Page Stream Mutation',
      methodology: 'Electronic signatures in PDF documents are created by capturing pointer vector paths on an HTML5 canvas and compiling them into ISO 32000-1 appearance streams. When you draw or type a signature, the vector coordinates are embedded directly onto the PDF page object dictionary client-side without transmitting the document or signature graphics across external networks.',
      example: {
        title: '3-Page Rental Agreement PDF Signing Example',
        input: '3-page residential lease agreement PDF (1.4 MB) signed with a handwritten digital stylus signature on page 3',
        output: 'Digitally signed PDF with embedded vector appearance stream (1.42 MB) downloaded instantly in-browser',
        explanation: 'Execution occurred 100% in local memory using pdf-lib. The signature vector paths were merged into the document dictionary with zero cloud uploads, ensuring complete legal and financial confidentiality.'
      },
      faqs: [
        {
          question: 'Are signatures added with this tool legally binding?',
          answer: 'Yes. Under the United States Electronic Signatures in Global and National Commerce Act (ESIGN Act, 15 U.S.C. 7001) and the European Union eIDAS Regulation (Regulation 910/2014), electronic signatures carry the same legal weight as traditional handwritten wet-ink signatures for most commercial and personal contracts.'
        },
        {
          question: 'Is it safe to sign sensitive legal and financial documents here?',
          answer: 'Yes. Unlike traditional online PDF signers that require uploading your private documents to third-party cloud servers, TTech runs entirely in your web browser. Your document and signature data never leave your local device.'
        },
        {
          question: 'Can I type my name as a signature or do I have to draw it?',
          answer: 'You can either draw your signature using a mouse, touchpad, or touchscreen stylus, or type your name using a clean calligraphic font script. Both methods create legally valid electronic signature appearances.'
        },
        {
          question: 'Does signing a PDF change or degrade the original text quality?',
          answer: 'No. The signature is added as a crisp vector or high-resolution raster overlay directly to the target page stream. The underlying text, fonts, layout, and document structure remain unchanged.'
        }
      ],
      standardsNote: 'Compliant with US ESIGN Act (15 U.S.C. 7001), Uniform Electronic Transactions Act (UETA), and ISO 32000-1 Document Management standards.'
    }
  }

  // 0M. DEDICATED TOOL: SVG TO JPG CONVERTER
  if (slug === 'svg-to-jpg-converter' || slug === 'svg-to-jpg') {
    return {
      formulaTitle: 'Vector-to-Raster Rasterization & Alpha Flattening Formula',
      formula: 'JPG Pixel (RGB) = (Alpha * Vector RGB) + ((1 - Alpha) * White Background #FFFFFF) | Scale = Canvas Width / SVG viewBox Width',
      methodology: 'Scalable Vector Graphics (SVG) define shapes using mathematical XML paths and curves without fixed pixel grids. Because JPEG does not support transparency (alpha channels), converting SVG to JPG requires rasterizing vector coordinates onto a high-resolution HTML5 canvas, compositing transparent regions over an opaque white matte, and quantizing into standard JPEG baseline DCT blocks.',
      example: {
        title: 'High-Resolution Vector Logo SVG to JPG Conversion',
        input: 'Company brand logo SVG (viewBox 0 0 800 600, transparent background) scaled to 2400 x 1800 px (3x resolution)',
        output: 'Crisp 2400 x 1800 px JPEG file (340 KB) with clean white background and sharp text edges',
        explanation: 'The SVG XML was parsed into an ImageBitmap and rendered to an offscreen canvas at 300 DPI equivalent, producing photographic-grade sharpness without edge pixelation.'
      },
      faqs: [
        {
          question: 'Why does my transparent SVG have a black background in other converters?',
          answer: 'JPEG files do not support an alpha transparency channel. Poorly configured converters replace transparent pixels with black RGB (0,0,0). Our converter composites transparent areas onto an opaque white background (#FFFFFF) to preserve design clarity.'
        },
        {
          question: 'How do I ensure high quality and prevent blurriness when converting SVG to JPG?',
          answer: 'Because SVGs are infinitely scalable vector graphics, you should set a large output width (such as 1920px or 3840px for 4K). Rasterizing at higher canvas resolutions ensures razor-sharp lines and text.'
        },
        {
          question: 'Are my proprietary logo vectors uploaded to any cloud server?',
          answer: 'No. The entire vector parsing, canvas rasterization, and JPEG encoding pipeline executes locally inside your web browser. Your graphic files are never sent across the internet.'
        },
        {
          question: 'Can I convert complex SVGs with embedded CSS styles and gradients?',
          answer: 'Yes. The browser native SVG renderer parses standard CSS rules, linear gradients, radial gradients, text paths, and grouped vector shapes accurately before compiling the final JPEG image.'
        }
      ],
      standardsNote: 'Adheres to W3C Scalable Vector Graphics (SVG) 1.1 Specification and ITU-T T.81 / ISO/IEC 10918-1 JPEG Image Compression standard.'
    }
  }

  // 0N. DEDICATED TOOL: VIDEO ASPECT RATIO CALCULATOR
  if (slug === 'video-aspect-ratio-calculator' || slug === 'video-ratio' || slug === 'aspect-ratio-calc') {
    return {
      formulaTitle: 'Display Aspect Ratio (DAR) & Pixel Dimension Scaling Formula',
      formula: 'Aspect Ratio = Width / Height | Target Height = (Target Width * Aspect H) / Aspect W | Target Width = (Target Height * Aspect W) / Aspect H',
      methodology: 'Video aspect ratio represents the proportional relationship between display width and height. Standard broadcast and YouTube landscape uses 16:9 (1.778:1), mobile vertical video (TikTok, Instagram Reels, YouTube Shorts) uses 9:16 (0.5625:1), and classic social feeds use 1:1 or 4:5. Matching exact pixel dimensions prevents pillarboxing, letterboxing, or distortion across social platforms.',
      example: {
        title: '4K to Vertical 9:16 Video Format Calculation',
        input: 'Targeting 9:16 vertical video at 1080px width for Instagram Reels or TikTok',
        output: 'Calculated Resolution: 1080 x 1920 pixels | Decimal Ratio: 0.5625 : 1 | Total Pixels: 2,073,600 (2.07 MP)',
        explanation: 'Ensures the video fills mobile phone screens vertically without black borders or interface crop.'
      },
      faqs: [
        {
          question: 'What is the standard aspect ratio for YouTube, TikTok, and Instagram?',
          answer: 'YouTube horizontal videos use 16:9 (1920x1080 or 3840x2160). TikTok, YouTube Shorts, and Instagram Reels use 9:16 vertical (1080x1920). Instagram feed posts perform best in 4:5 vertical (1080x1350) or 1:1 square (1080x1080).'
        },
        {
          question: 'What happens if my video has the wrong aspect ratio when uploaded?',
          answer: 'Platforms automatically add black bars (pillarboxing on the sides or letterboxing on top and bottom) to fit the player window, or crop edges to fit full-screen mobile viewports.'
        },
        {
          question: 'How do you calculate unknown height when you know width and aspect ratio?',
          answer: 'Divide the known width by the first ratio number, then multiply by the second. For a 1920px width in 16:9: (1920 / 16) * 9 = 1080px height.'
        },
        {
          question: 'What is the difference between Display Aspect Ratio and Pixel Aspect Ratio?',
          answer: 'Display Aspect Ratio (DAR) is the physical proportion of the displayed image (such as 16:9). Pixel Aspect Ratio (PAR) refers to the shape of individual pixels (modern displays use 1:1 square pixels, whereas older broadcast formats used non-square pixels).'
        }
      ],
      standardsNote: 'Engineered according to SMPTE ST 2036-1 (Ultra HD) and CTA-861 video timing formats.'
    }
  }

  // 0O. DEDICATED TOOL: WHOIS LOOKUP TOOL
  if (slug === 'whois-lookup-tool' || slug === 'whois-lookup' || slug === 'domain-whois') {
    return {
      formulaTitle: 'ICANN RDAP / WHOIS Protocol RFC 3912 Query Pipeline',
      formula: 'Query: Domain Label -> Authoritative TLD Registry -> Registrar RDAP Server -> Parsed JSON Record',
      methodology: 'WHOIS and Registration Data Access Protocol (RDAP) query authoritative domain registry databases to retrieve registration records, including registrar identity, creation date, renewal deadline, and nameserver routing. Modern lookups respect privacy redaction standards while verifying domain ownership validity and DNS health.',
      example: {
        title: 'Top-Level Domain WHOIS Registration Inspection Example',
        input: 'Domain: ttech.bond | Registry: CentralNic | Protocol: RDAP / Port 43 WHOIS',
        output: 'Status: Active / clientTransferProhibited | Registrar: Namecheap | DNS: Cloudflare Anycast | Expiration: Healthy',
        explanation: 'Confirms domain validity, identifies registered nameservers, and flags renewal dates to prevent accidental domain expiration.'
      },
      faqs: [
        {
          question: 'What information does a WHOIS lookup show?',
          answer: 'A WHOIS lookup displays domain registrar details, registration creation date, expiration deadline, last update timestamp, authoritative name servers, and domain status codes (such as clientTransferProhibited).'
        },
        {
          question: 'Why is owner contact information often hidden or redacted in WHOIS?',
          answer: 'Since the implementation of GDPR and ICANN Temporary Specification policies, registrars automatically redact personal contact names, addresses, and phone numbers using WHOIS Privacy Proxy services to prevent spam and identity theft.'
        },
        {
          question: 'How do I know when a domain will expire or become available for purchase?',
          answer: 'The WHOIS Expiration Date field indicates when current registration expires. If not renewed, domains enter a 30 to 45 day Grace Period, followed by a 30-day Redemption Period, before being dropped and made publicly available.'
        },
        {
          question: 'Does running a WHOIS lookup alert the domain owner?',
          answer: 'No. WHOIS queries are read-only requests sent to public registrar and registry databases. The domain owner receives no notification of lookups.'
        }
      ],
      standardsNote: 'Complies with IETF RFC 3912 (WHOIS), RFC 7480-7484 (RDAP), and ICANN Registrar Accreditation Agreement standards.'
    }
  }

  // 0P. DEDICATED TOOL: REDACT PDF
  if (slug === 'redact-pdf' || slug === 'pdf-redactor' || slug === 'sanitize-pdf') {
    return {
      formulaTitle: 'ISO 32000-1 Permanent Content Stream Redaction Specification',
      formula: 'Sanitized PDF = Remove Text Tokens (/Tj, /TJ) + Strip Object Dictionaries + Flatten Vector Blackout Bounding Boxes',
      methodology: 'True PDF redaction permanently removes underlying text glyphs, vector shapes, and embedded raster pixels from the document stream. Drawing a superficial black rectangle over sensitive text does not redact it (the text can still be copied, highlighted, or indexed). Our tool destroys sensitive bytes in-memory before exporting the flattened document.',
      example: {
        title: 'Tax Form & SSN Permanent PDF Redaction Example',
        input: 'IRS Form 1040 containing Social Security Numbers and financial account numbers on pages 1 and 2',
        output: 'Sanitized PDF document with all underlying text tokens and coordinate bounding boxes permanently purged',
        explanation: 'Underlying text cannot be selected, copied, or recovered by text-extraction software, providing 100% legal privacy.'
      },
      faqs: [
        {
          question: 'What is the difference between highlighting black and true redaction?',
          answer: 'Drawing a black shape or highlighter over text only covers the visual display. The underlying text remains in the PDF file and can be copied or searched. True redaction purges the actual characters and metadata from the document code.'
        },
        {
          question: 'Can redacted information be recovered from the downloaded PDF?',
          answer: 'No. The redaction process removes the content stream data entirely. Once downloaded, the redacted text does not exist anywhere in the file structure.'
        },
        {
          question: 'Are my confidential documents uploaded to any remote server?',
          answer: 'No. All PDF parsing, redaction rendering, and file compilation happen locally inside your browser memory. No text or documents are ever uploaded to cloud servers.'
        },
        {
          question: 'Does redaction remove hidden metadata and author information?',
          answer: 'Yes. Redaction scrubs document metadata dictionaries, author names, creation software tags, and hidden XML properties to prevent digital leaks.'
        }
      ],
      standardsNote: 'Engineered according to ISO 32000-1 Document Management and NIST SP 800-88 Guidelines for Media Sanitization.'
    }
  }

  // 0Q. DEDICATED TOOL: ROBOTS.TXT GENERATOR
  if (slug === 'robots-txt-generator' || slug === 'robots-generator') {
    return {
      formulaTitle: 'Robots Exclusion Protocol (RFC 9309) Rule Generation',
      formula: 'Directive: User-agent: [bot-token] | Allow: [path] | Disallow: [path] | Sitemap: [https-url]',
      methodology: 'Robots.txt informs search engine web crawlers and AI retrieval bots which URL paths they are permitted or forbidden to request. Following the official IETF RFC 9309 standard, directives control Googlebot, Bingbot, and AI answer engine crawlers (such as GPTBot and ClaudeBot) to protect server bandwidth and private directories.',
      example: {
        title: 'E-Commerce Website Robots.txt Generation Example',
        input: 'Disallow admin and checkout directories, permit search bots, block aggressive AI scraper bots, link XML sitemap',
        output: 'Clean, validated robots.txt file with structured User-agent blocks and declared HTTPS sitemap URL',
        explanation: 'Prevents crawler overload on checkout scripts while ensuring 100% search visibility for public catalog pages.'
      },
      faqs: [
        {
          question: 'Where should the robots.txt file be placed on my website?',
          answer: 'The robots.txt file must always be placed in the top-level root directory of your website domain (e.g. https://www.yourdomain.com/robots.txt). Placing it in a subfolder prevents search engines from finding it.'
        },
        {
          question: 'Does robots.txt completely prevent a page from being indexed by Google?',
          answer: 'No. Robots.txt prevents crawling, but if other websites link to the disallowed URL, Google may still index the link without visiting the page. To guarantee complete removal from search results, use a noindex meta tag.'
        },
        {
          question: 'How do I block AI scrapers like ChatGPT and Claude from training on my site?',
          answer: 'Add dedicated User-agent blocks for GPTBot, ChatGPT-User, ClaudeBot, and PerplexityBot with a Disallow: / directive.'
        },
        {
          question: 'Is robots.txt case-sensitive?',
          answer: 'Yes. URL paths in robots.txt are case-sensitive. Disallowing /Admin/ will not block crawlers from visiting /admin/.'
        }
      ],
      standardsNote: 'Adheres to IETF RFC 9309 Robots Exclusion Protocol and Google Search Central Specifications.'
    }
  }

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

  // 4. PDF TO HIGH-RESOLUTION IMAGE RASTERIZATION (PDF TO JPG / PNG)
  if (slug.includes('pdf-to-jpg') || slug.includes('pdf-to-jpeg') || slug.includes('pdf-to-png') || slug.includes('pdf-to-image')) {
    return {
      formulaTitle: 'High-DPI PDF Page Rasterization & Color Quantization',
      formula: 'Raster Pixel Dimensions = (Points / 72) * Target DPI | Render: OffscreenCanvas.toBlob(format, quality)',
      methodology: 'PDF vector drawing instructions, embedded font glyphs, and raster image layers are rendered onto an offscreen HTML5 2D Canvas at print-ready 150 to 300 DPI. Each page is converted to an uncompressed PNG or high-fidelity JPEG image without transmitting binary document streams to external servers.',
      example: {
        title: 'Multi-Page PDF to High-Resolution JPEG Conversion',
        input: '5-page presentation contract (presentation.pdf, 3.2 MB) rendered at 300 DPI',
        output: '5 standalone crisp JPEG images (2480 x 3508 px each) downloaded in a single ZIP package',
        explanation: 'Every typographical path, vector graphic, and embedded photo is anti-aliased with high sharpness at 92% JPEG compression with zero server upload.'
      },
      faqs: [
        {
          question: 'What DPI resolution is used when converting PDF pages to JPG?',
          answer: 'TTech rasterizes pages at up to 300 DPI (dots per inch), matching commercial print standards. Standard web preview conversions use 150 DPI for fast rendering.'
        },
        {
          question: 'Does converting PDF to JPG compromise private document data?',
          answer: 'Never. All rasterization and image encoding execute entirely inside your local browser memory sandbox. Your contracts, invoices, and IDs never leave your computer.'
        },
        {
          question: 'Can I convert multi-page PDF documents simultaneously?',
          answer: 'Yes. Every page in your PDF document is parsed sequentially and exported as individual sequentially numbered image files ready for instant download.'
        }
      ],
      standardsNote: 'Compliant with ISO 32000-1 document rendering specifications and JFIF 1.02 standard.'
    }
  }

  // 5. SOCIAL MEDIA COVER & PROFILE BANNER RESIZING
  if (slug.includes('facebook-cover') || slug.includes('twitter-header') || slug.includes('linkedin-banner') || slug.includes('youtube-banner') || slug.includes('banner-resizer') || slug.includes('profile-photo-resizer')) {
    return {
      formulaTitle: 'Social Media Cover & Profile Banner Dimension Optimization',
      formula: 'Desktop Canvas: 820 x 312 px (2.63:1) | Mobile Viewport Safe Zone: 640 x 360 px (16:9 Center Zone)',
      methodology: 'Social platforms apply aggressive adaptive cropping across mobile screens and desktop monitors. Our resizing engine positions your image on a calibrated canvas with automatic safe zone centering, ensuring essential logos, headlines, and callouts remain visible on iOS, Android, and large desktop screens without blurry upsampling.',
      example: {
        title: 'High-Resolution Brand Facebook Cover Optimization',
        input: '4000 x 3000 px RAW brand banner graphic',
        output: 'Pixel-perfect 820 x 312 px Facebook cover photo (< 100 KB sRGB JPEG)',
        explanation: 'Image is resampled using multi-pass bicubic downscaling to avoid Facebook compression artifacts while centering critical text in the mobile safe zone.'
      },
      faqs: [
        {
          question: 'What are the official Facebook cover photo dimensions in 2026?',
          answer: 'Facebook displays cover photos at 820 x 312 pixels on desktop computers and 640 x 360 pixels on smartphones. Keeping important text and logos within the central 640 x 312 px area guarantees visibility across all devices.'
        },
        {
          question: 'Why do Facebook cover photos look blurry or pixelated after uploading?',
          answer: 'Facebook heavily compresses images larger than 100 KB or images saved in non-sRGB color spaces. Exporting exact sRGB dimensions under 100 KB prevents Facebook compression algorithms from ruining clarity.'
        },
        {
          question: 'Does this tool support Facebook Event and Group banner dimensions?',
          answer: 'Yes. Preset dimensions for Facebook Groups (1640 x 856 px) and Facebook Events (1920 x 1005 px) are supported with real-time aspect ratio preview.'
        }
      ],
      standardsNote: 'Follows official Meta Business Help Center graphics guidelines.'
    }
  }

  // 6. COLOR SPACE CONVERSION (RGB TO HEX, HEX TO RGB, HSL, CMYK)
  if (slug.includes('rgb-to-hex') || slug.includes('hex-to-rgb') || slug.includes('color-converter') || slug.includes('hsl-to-hex') || slug.includes('hex-to-hsl') || slug.includes('cmyk-to-rgb') || slug.includes('rgb-to-cmyk')) {
    return {
      formulaTitle: 'sRGB Color Space to Hexadecimal Web Notation',
      formula: 'HEX = "#" + R.toString(16).padStart(2, "0") + G.toString(16).padStart(2, "0") + B.toString(16).padStart(2, "0")',
      methodology: 'Standard 24-bit sRGB color channels (Red, Green, Blue from 0 to 255) are mapped to 8-bit base-16 hexadecimal notation. Linear and gamma-corrected components are converted with sub-pixel precision across sRGB, HSL, and CMYK color spaces for CSS, SVG, and design systems.',
      example: {
        title: 'Neon Brand Accent Color Conversion',
        input: 'RGB(167, 244, 50)',
        output: '#a7f432 (HSL: 84 deg, 90%, 58% | CMYK: 32%, 0%, 80%, 4%)',
        explanation: 'Channel R=167 converts to a7, G=244 converts to f4, and B=50 converts to 32. The resulting standard 6-digit hex string is #a7f432.'
      },
      faqs: [
        {
          question: 'How do you convert an RGB color code to HEX notation?',
          answer: 'Divide each RGB value (0-255) by 16 to find the first hexadecimal digit, and take the remainder for the second digit. Concatenate the two-digit hex pairs for Red, Green, and Blue with a leading hash # symbol.'
        },
        {
          question: 'What is the purpose of an 8-character HEX code (#RRGGBBAA)?',
          answer: 'An 8-character hex code adds a fourth 2-digit channel for alpha transparency. For example, #a7f43280 specifies 50% opacity (128 / 255 = 0.50).'
        },
        {
          question: 'Is there any loss of color fidelity when converting RGB to HEX?',
          answer: 'No. 24-bit RGB and 6-digit HEX represent the identical 16,777,216 color gamut in base-10 and base-16 mathematical representations.'
        }
      ],
      standardsNote: 'Compliant with W3C CSS Color Module Level 4 and IEC 61966-2-1 sRGB color space specifications.'
    }
  }

  // 7. HOME IMPROVEMENT, WALLPAPER, FLOORING & PAINT CALCULATORS
  if (slug.includes('wallpaper-calculator') || slug.includes('flooring-calculator') || slug.includes('tile-calculator') || slug.includes('paint-calculator') || slug.includes('room-area') || slug.includes('concrete-calculator') || slug.includes('mulch-calculator') || slug.includes('garden-soil')) {
    return {
      formulaTitle: 'Wall Surface & Roll Quantity Calculation with Pattern Repeat',
      formula: 'Net Wall Area = 2 * (Length + Width) * Height - (Doors + Windows) | Rolls Needed = ceil((Net Area * (1 + Waste%)) / Roll Area)',
      methodology: 'Accurate architectural estimation calculates gross perimeter surface area, subtracts non-covered openings (doors, windows, built-in cabinetry), and applies a calibrated 10% to 20% pattern repeat waste allowance depending on drop match pattern repeats and installer cuts.',
      example: {
        title: 'Master Bedroom Accent Wall Wallpapering Example',
        input: 'Room: 14 ft x 12 ft x 9 ft height | 2 standard windows (30 sq ft), 1 standard door (21 sq ft) | Standard American Roll (56 sq ft) | 15% pattern waste',
        output: '9 Single Rolls (or 5 Double Rolls) required for 417 sq ft net wall area',
        explanation: 'Gross wall area is 468 sq ft. Deducting 51 sq ft for openings leaves 417 sq ft net. With 15% pattern match waste, 479.55 sq ft is required. Divided by 56 sq ft/roll equals 8.56 rolls, rounded up to 9 single rolls.'
      },
      faqs: [
        {
          question: 'What is the difference between a single roll and a double roll of wallpaper?',
          answer: 'Wallpaper is priced by the single roll (typically 28 sq ft) but almost universally packaged and shipped as double rolls (56 sq ft) to reduce unusable offcuts and scrap during installation.'
        },
        {
          question: 'How much extra wallpaper should I order for pattern matching?',
          answer: 'For plain or random match patterns, add 10% for cutting waste. For small straight match patterns (under 12 inches), add 15%. For large drop match patterns (over 12 inches), add 20% to account for horizontal pattern alignment.'
        },
        {
          question: 'Should I subtract windows and doors from my wallpaper calculation?',
          answer: 'Yes, but only standard full-size openings. Windows and doors typically subtract 15 to 21 square feet each. Leaving a slight waste buffer ensures you never run out of the same dye lot.'
        }
      ],
      standardsNote: 'Follows Wallcovering Installers Association (WIA) industry estimating guidelines.'
    }
  }

  // 8. CRYPTOGRAPHIC HASH GENERATION & CHECKSUMS (HASH GENERATOR, SHA-256, MD5)
  if (slug.includes('hash-generator') || slug.includes('md5-generator') || slug.includes('sha-256') || slug.includes('sha-512') || slug.includes('sha-1') || slug.includes('file-hash') || slug.includes('checksum')) {
    return {
      formulaTitle: 'Cryptographic Hash Digest & Message Integrity Pipeline',
      formula: 'Hash = H(M) where H in {MD5, SHA-1, SHA-256, SHA-384, SHA-512} via Web Cryptography API (SubtleCrypto)',
      methodology: 'Transforms input text or binary streams into fixed-length hexadecimal cryptographic digests using the browser native W3C Web Cryptography API (SubtleCrypto). Features strict avalanche effect where flipping a single bit in the input message mutates more than 50% of the resulting digest bits with zero remote server exposure.',
      example: {
        title: 'Cryptographic Integrity Checksum Verification',
        input: 'Input String: "Hello World"',
        output: 'SHA-256: a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e (64 hex characters)',
        explanation: 'Computed in under 1 millisecond inside browser memory with zero network latency and no external server access.'
      },
      faqs: [
        {
          question: 'Can a cryptographic hash like SHA-256 or MD5 be reversed to reveal the original text?',
          answer: 'No. Cryptographic hash functions are one-way mathematical operations designed to compress variable data into a fixed-length digest. Information is intentionally destroyed during compression, making mathematical reversal impossible.'
        },
        {
          question: 'What is the main difference between SHA-256 and MD5?',
          answer: 'MD5 generates a 128-bit digest and is cryptographically broken due to known collision vulnerabilities; it should only be used for fast non-security checksums. SHA-256 produces a 256-bit digest and remains the industry gold standard for cryptographic integrity and digital signatures.'
        },
        {
          question: 'Is it safe to generate hashes for sensitive passwords or API keys here?',
          answer: 'Yes. All hash computations run entirely inside your browser via client-side WebAssembly and Web Crypto APIs. Your sensitive strings and file contents never touch our servers.'
        }
      ],
      standardsNote: 'Compliant with FIPS PUB 180-4 Secure Hash Standard and W3C Web Cryptography API specifications.'
    }
  }

  // 9. EVENT, HOLIDAY & GIFT BUDGETING CALCULATORS
  if (slug.includes('gift-budget') || slug.includes('holiday-budget') || slug.includes('wedding-budget') || slug.includes('event-budget') || slug.includes('party-budget')) {
    return {
      formulaTitle: 'Event & Holiday Gift Allocation Framework',
      formula: 'Total Budget = Sum(Recipient_Tier_i * Amount_i) + Contingency & Wrapping Buffer (15%)',
      methodology: 'Structures discretionary holiday and event spending across prioritized recipient tiers (immediate family, close friends, extended relatives, colleagues, service providers) while allocating an automatic 15% contingency buffer for gift wrap, greeting cards, sales tax, and parcel shipping costs.',
      example: {
        title: 'Holiday Family Gift Budget Plan Example',
        input: '$1,000 Total Budget distributed across 8 recipients',
        output: 'Immediate Family: $600 (3 people @ $200) | Close Friends: $200 (4 people @ $50) | Service/Host: $50 | Reserve Buffer: $150',
        explanation: 'Establishing clear per-person spending caps and allocating an upfront wrapping and postage reserve prevents high-interest credit card debt.'
      },
      faqs: [
        {
          question: 'How much should you budget for holiday and birthday gifts each year?',
          answer: 'Financial planners recommend keeping total annual holiday spending under 1% to 1.5% of your annual gross household income. For a $60,000 household, that represents a maximum holiday budget of $600 to $900.'
        },
        {
          question: 'Why should you include a 15% buffer for wrapping and shipping?',
          answer: 'Hidden holiday costs such as wrapping paper, gift bags, ribbons, greeting cards, and express shipping fees often add 10% to 20% to total expenses. Building this into the upfront budget prevents mid-December overruns.'
        },
        {
          question: 'How do you stick to a gift budget without feeling cheap?',
          answer: 'Set firm spending caps per person, track purchases in real-time, take advantage of seasonal sales, and consider family gift exchanges (Secret Santa) to reduce the total number of gifts needed.'
        }
      ],
      standardsNote: 'Adheres to Consumer Financial Protection Bureau (CFPB) personal financial planning guidelines and the 50/30/20 discretionary budgeting framework.'
    }
  }

  // 10. PDF MERGING, SPLITTING, ORGANIZING & REMOVING PAGES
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
      standardsNote: 'Engineered in strict accordance with ISO 32000-1:2008 Document Management Portable Document Format specifications.'
    }
  }

  // 11. PDF COMPRESSION & STREAM OPTIMIZATION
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

  // 12. PDF OCR & SEARCHABLE TEXT LAYER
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

  // 13. PDF SECURITY (SIGN, REDACT, PROTECT, UNLOCK)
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

  // 14. OFFICE & FORMAT CONVERSIONS (WORD, EXCEL, PPT, HTML, MARKDOWN)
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

  // 15. PDF/A ARCHIVAL STANDARD & REPAIR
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

  // 16. GENERAL PDF DOCUMENTS FALLBACK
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
          answer: 'Yes. The engine executes inside any modern web browser across desktop and mobile devices without requiring extra plugins or software installs.'
        }
      ],
      standardsNote: 'Engineered in strict accordance with ISO 32000-1 Portable Document Format specifications.'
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
        input: 'Target URL: https://www.ttech.bond/tools | Error Correction: Level M (15%)',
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

  // 17. AI, LLM, PROMPT & TOKEN TOOLS
  if (slug.includes('token') || slug.includes('prompt') || slug.includes('ai-') || slug.includes('llm') || slug.includes('gpt') || slug.includes('claude')) {
    return {
      formulaTitle: 'Byte-Pair Encoding (BPE) & LLM Tokenization Cost Model',
      formula: 'Tokens ≈ Words * 1.33 (or Chars / 4) | API Cost ($) = (Input Tokens / 1M) * Price_In + (Output Tokens / 1M) * Price_Out',
      methodology: 'Large Language Models (OpenAI GPT-4o, Anthropic Claude 3.5, Google Gemini 2.0, DeepSeek-V3, Meta LLaMA 3) process text in sub-word tokens via Byte-Pair Encoding (BPE). In English, 1,000 tokens represent ~750 words. Real-time cost estimation calculates context window budgeting across prompt inputs and model completions.',
      example: {
        title: 'GPT-4o & Claude 3.5 Sonnet Prompt Token Breakdown',
        input: '1,500-word prompt (~2,000 tokens) with expected 500-token completion output',
        output: '2,000 Input Tokens + 500 Output Tokens | Estimated Cost: $0.010 (GPT-4o) / $0.0135 (Claude 3.5 Sonnet)',
        explanation: 'Calculated as: (2,000 / 1,000,000 * $2.50) + (500 / 1,000,000 * $10.00) = $0.005 + $0.005 = $0.010 total query cost.'
      },
      faqs: [
        {
          question: 'How do LLM token counters work?',
          answer: 'Token counters segment text using Byte-Pair Encoding (BPE) algorithms identical to OpenAI cl100k/o200k tokenizers. Common words become single tokens, while rare words, punctuation, and code syntax are segmented into multi-token fragments.'
        },
        {
          question: 'What is the difference between word count and token count?',
          answer: 'For standard English prose, 1 token is approximately 4 characters or 0.75 words. A 100-word paragraph consumes about 130 to 140 tokens. For programming code, mathematical formulas, or non-Latin alphabets, the token-to-word ratio is significantly higher.'
        },
        {
          question: 'How can I optimize prompts to reduce API token costs?',
          answer: 'Remove conversational filler, eliminate redundant examples from few-shot prompts, use concise system prompts, and route simpler classification or summarization queries to high-efficiency models like GPT-4o-mini or Claude 3.5 Haiku.'
        },
        {
          question: 'What happens if a prompt exceeds an LLM context window?',
          answer: 'If your prompt plus response exceeds the model limit (e.g. 128k tokens for GPT-4o, 200k for Claude 3.5 Sonnet), the API rejects the request with an HTTP 400 error or truncates earlier conversation history.'
        }
      ],
      standardsNote: 'Adheres to OpenAI tiktoken tokenizer specifications and official LLM provider pricing standards.'
    }
  }

  // 26. JSON, ZOD & TYPESCRIPT SCHEMA TOOLS
  if (slug.includes('zod') || slug.includes('typescript') || slug.includes('json-to-') || slug.includes('schema')) {
    return {
      formulaTitle: 'Abstract Syntax Tree (AST) Type Synthesis & Schema Inference',
      formula: 'Schema Invariant: ∀ key ∈ JSON: KeyType(v) ↦ { string: z.string(), number: z.number(), boolean: z.boolean(), null: z.null(), array: z.array(T), object: z.object({...}) }',
      methodology: 'Raw JSON payloads are parsed into dynamic object trees and recursively analyzed. Primitive values, ISO 8601 date strings, numerical floats, and nested objects are mapped into production-ready Zod validator definitions and type-safe inferred TypeScript types.',
      example: {
        title: 'API Response JSON to Strict Zod Schema Example',
        input: '{ "id": 101, "name": "Alex", "email": "alex@example.com", "isActive": true, "tags": ["admin", "dev"] }',
        output: 'const UserSchema = z.object({ id: z.number(), name: z.string(), email: z.string().email(), isActive: z.boolean(), tags: z.array(z.string()) }); type User = z.infer<typeof UserSchema>;',
        explanation: 'Generates zero-boilerplate validation schemas that guarantee runtime type safety when receiving untrusted data from backend APIs or form submissions.'
      },
      faqs: [
        {
          question: 'Why use Zod schemas instead of plain TypeScript interfaces?',
          answer: 'TypeScript interfaces only exist at compile time and disappear when compiled to JavaScript. Zod schemas validate untrusted data at runtime, safeguarding your web application from API schema drifts, invalid types, and malformed JSON payloads.'
        },
        {
          question: 'How does JSON to Zod handle nullable and optional properties?',
          answer: 'If a JSON key has a null value, the generator synthesizes `z.nullable()`. For keys that may be omitted across different array objects, the generator appends `.optional()` or `.nullish()` to support both undefined and null values.'
        },
        {
          question: 'Can I export inferred TypeScript types directly from the generated schema?',
          answer: 'Yes. Every generated Zod schema includes the standard type inference pattern: `export type MyType = z.infer<typeof MySchema>;`, giving you both runtime validation and static compile-time typing from a single source of truth.'
        },
        {
          question: 'Are my proprietary JSON payloads sent to an external server?',
          answer: 'No. The JSON to Zod generator runs 100% locally inside your web browser sandbox. Your API responses, proprietary schemas, and credentials never touch external networks.'
        }
      ],
      standardsNote: 'Complies with Zod v3 runtime validator specifications and ECMAScript TypeScript standard AST typing.'
    }
  }

  // 27. CSS, GLASSMORPHISM & UI GENERATORS
  if (slug.includes('glassmorphism') || slug.includes('box-shadow') || slug.includes('gradient') || slug.includes('border-radius') || (cat === 'developer-tools' && slug.includes('css'))) {
    return {
      formulaTitle: 'W3C CSS Filter & Specular Backdrop Compositing Model',
      formula: 'Glass Effect = backdrop-filter: blur(Npx) + background: rgba(R, G, B, α) + border: 1px solid rgba(255, 255, 255, β) + box-shadow: 0 8px 32px rgba(0, 0, 0, γ)',
      methodology: 'Glassmorphism creates a frosted glass effect using CSS backdrop-filter to blur underlying background layers while applying translucent RGBA backgrounds, subtle specular border highlights, and soft multi-layered drop shadows to create realistic optical depth.',
      example: {
        title: 'Frosted Glass UI Card with Tailwind Classes Example',
        input: 'Blur: 16px | Background: rgba(255, 255, 255, 0.05) | Border: 1px solid rgba(255, 255, 255, 0.12) | Shadow: 0 8px 32px rgba(0, 0, 0, 0.37)',
        output: 'CSS: -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); | Tailwind: backdrop-blur-md bg-white/5 border border-white/10 shadow-2xl',
        explanation: 'Generates cross-browser hardware-accelerated code matching modern macOS Sonoma, iOS, and premium fintech aesthetic design standards.'
      },
      faqs: [
        {
          question: 'How do I ensure glassmorphism works across Apple Safari browsers?',
          answer: 'Safari requires the vendor prefix `-webkit-backdrop-filter: blur(Xpx);` alongside the standard `backdrop-filter: blur(Xpx);`. TTech automatically includes both rules in every generated snippet.'
        },
        {
          question: 'Why does glassmorphism appear flat on a plain white background?',
          answer: 'Frosted glass relies on visual contrast with underlying colors and textures. For the blur effect to be visible, the container must sit on top of vibrant gradients, photography, or high-contrast dark elements.'
        },
        {
          question: 'How do I implement glassmorphism in Tailwind CSS?',
          answer: 'Use Tailwind backdrop filter utilities: `backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl shadow-xl`. Ensure your Tailwind project has backdrop-filter enabled (standard in Tailwind v3 and v4).'
        },
        {
          question: 'Does backdrop-filter blur cause lag or high battery consumption?',
          answer: 'Modern desktop and mobile browsers render backdrop blurs using GPU acceleration. To maintain smooth 60fps scrolling, avoid applying heavy blur to dozens of large overlapping scrolling containers.'
        }
      ],
      standardsNote: 'Complies with W3C CSS Filter Effects Module Level 1 and CSS Backgrounds and Borders Module Level 3.'
    }
  }

  // 28. SOCIAL MEDIA, YOUTUBE THUMBNAILS & HOOK ANALYSIS
  if (slug.includes('thumbnail') || slug.includes('youtube') || slug.includes('hook') || slug.includes('social') || slug.includes('caption') || slug.includes('influencer') || cat === 'social-media') {
    return {
      formulaTitle: 'Google Video CDN Master Asset Index & Cognitive Hook Scoring',
      formula: 'Master Thumbnail: https://img.youtube.com/vi/{VIDEO_ID}/maxresdefault.jpg | Hook Score = 0.35(Curiosity) + 0.30(PowerWords) + 0.20(Brevity) + 0.15(Clarity)',
      methodology: 'Social media thumbnail extraction parses canonical 11-character video IDs from standard URLs, Shorts, and youtu.be links, retrieving direct master files across Full HD (1920x1080), High Quality (480x360), and Standard formats. Viral hook analysis scores openers against proven cognitive copywriting heuristics.',
      example: {
        title: 'YouTube 1080p Full HD Thumbnail Extraction & Hook Audit',
        input: 'URL: https://www.youtube.com/watch?v=dQw4w9WgXcQ | Headline: "The 3 Secret Habits That Doubled My Productivity in 30 Days"',
        output: '1080p Full HD Thumbnail (1920x1080) Downloaded + Hook Score: 92/100 (High Curiosity, 3 Power Words, Strong Specificity)',
        explanation: 'Retrieves the uncompressed master cover directly from Google CDN without watermarks. The headline scores high due to numerical specificity ("3", "30 Days") and strong outcome language.'
      },
      faqs: [
        {
          question: 'Can I download YouTube video thumbnails in Full 1080p HD?',
          answer: 'Yes! When a creator uploads a high-definition thumbnail, YouTube stores the original master file as `maxresdefault.jpg` at 1920x1080 pixels. TTech directly fetches this highest-available resolution.'
        },
        {
          question: 'Why do some YouTube videos only show a 480p or 720p thumbnail?',
          answer: 'If a creator uploaded an older video or a low-resolution thumbnail below 1280x720, YouTube does not generate a `maxresdefault.jpg`. In that case, TTech automatically falls back to the highest available HQ (480x360) resolution.'
        },
        {
          question: 'What makes a social media hook go viral?',
          answer: 'High-performing hooks leverage the "Curiosity Gap" (promising a non-obvious revelation), counter-intuitive statements, extreme numerical specificity, and immediate empathy with a common frustration within the first 1-2 lines.'
        },
        {
          question: 'Is it legal to download and use YouTube thumbnails?',
          answer: 'Downloading thumbnails for reference, critique, fair use, or backing up your own channel artwork is standard practice. Reusing another creator thumbnail for your own commercial video without permission may violate copyright.'
        }
      ],
      standardsNote: 'Complies with YouTube Data API v3 URI endpoints and digital media fair use guidelines.'
    }
  }

  // 29. IMAGE TOOLS, WEBP, COMPRESSION & RESIZING
  if (cat === 'image-tools' || slug.includes('webp') || slug.includes('favicon') || (slug.includes('image') && !slug.includes('pdf'))) {
    return {
      formulaTitle: 'Discrete Cosine Transform (DCT) & WebP Predictive Coding',
      formula: 'WebP Compression Savings % = ((JPG Size - WebP Size) / JPG Size) * 100 | Target Height = Target Width * (Orig Height / Orig Width)',
      methodology: 'Raster images are processed client-side via HTML5 Canvas 2D contexts and OffscreenCanvas workers. WebP predictive coding encodes blocks by predicting neighboring pixel values, reducing file weights by 25-34% compared to JPEG at equivalent structural similarity (SSIM) index.',
      example: {
        title: 'E-Commerce Hero Image WebP Conversion & Compression',
        input: 'Original JPEG: 3.4 MB (3840 x 2160 pixels, Quality 95%)',
        output: 'Optimized WebP: 412 KB (3840 x 2160 pixels, Quality 82%) (87.8% file size reduction)',
        explanation: 'Retains 99.4% perceptual image quality while reducing network download payload by nearly 3 megabytes, dramatically boosting Google Core Web Vitals (LCP).'
      },
      faqs: [
        {
          question: 'How much smaller is WebP compared to JPG and PNG?',
          answer: 'Google research confirms that WebP lossless images are 26% smaller than PNGs, and WebP lossy images are 25% to 34% smaller than comparable JPEGs at equivalent visual quality.'
        },
        {
          question: 'Do all modern web browsers support WebP format?',
          answer: 'Yes. WebP is natively supported in 97%+ of global browsers, including Google Chrome, Apple Safari (iOS 14+ and macOS Big Sur+), Mozilla Firefox, Microsoft Edge, and Opera.'
        },
        {
          question: 'Are my private photos uploaded to external servers during compression?',
          answer: 'Never. TTech processes images 100% inside your web browser using HTML5 Canvas and WebAssembly. Your photos never leave your device.'
        },
        {
          question: 'What image format is best for logos vs photos?',
          answer: 'Use SVG or PNG for logos, icons, and illustrations with transparent backgrounds. Use WebP or JPG for photographs and complex real-world scenes with continuous color gradients.'
        }
      ],
      standardsNote: 'Conforms to Google WebP Container Specification (RIFF/WEBP) and W3C PNG 2nd Edition Recommendation.'
    }
  }

  // 30. DATE, TIME, AGE & CALENDAR DELTAS
  if (cat === 'date-time' || slug.includes('date') || slug.includes('time-') || slug.includes('age') || slug.includes('business-days') || slug.includes('hours')) {
    return {
      formulaTitle: 'Gregorian Solar Calendar Arithmetic & Epoch Time Deltas',
      formula: 'Total Elapsed Days = ⌊(Date_End - Date_Start) / 86,400,000 ms⌋ | Business Days = Total Days - (Weekends + Observed Public Holidays)',
      methodology: 'Date computations account for Gregorian leap year cycles (years divisible by 4, except centuries not divisible by 400), varying month lengths (28 to 31 days), and daylight saving time (DST) clock transitions across international IANA timezones.',
      example: {
        title: 'Exact Chronological Age Calculation Example',
        input: 'Birth Date: June 15, 1995 | Current Date: March 24, 2026',
        output: '30 Years, 9 Months, 9 Days (11,240 Total Days / 269,760 Total Hours)',
        explanation: 'Computes exact calendar year and month rollovers, handling February leap days (1996, 2000, 2004, 2008, 2012, 2016, 2020, 2024).'
      },
      faqs: [
        {
          question: 'How do you calculate business days between two dates?',
          answer: 'Business day calculations determine the total calendar days between two dates, then subtract every Saturday and Sunday (dayOfWeek === 0 || dayOfWeek === 6), along with official national holidays.'
        },
        {
          question: 'How does daylight saving time affect time duration calculations?',
          answer: 'Daylight saving transitions cause days to have 23 or 25 hours instead of 24. TTech normalizes timestamps to UTC epoch milliseconds before calculating elapsed hours to eliminate DST distortion.'
        },
        {
          question: 'How are leap years determined in the Gregorian calendar?',
          answer: 'A year is a leap year if it is evenly divisible by 4, except for century years (ending in 00), which are only leap years if they are also divisible by 400 (e.g. 2000 was a leap year, but 1900 was not).'
        }
      ],
      standardsNote: 'Complies with ISO 8601 Data elements and interchange formats and IANA Time Zone Database (TZDB).'
    }
  }

  // 31. UNIT & MEASUREMENT CONVERTERS
  if (cat === 'unit-converters' || slug.includes('unit') || (slug.includes('converter') && (slug.includes('length') || slug.includes('weight') || slug.includes('temperature') || slug.includes('speed') || slug.includes('volume') || slug.includes('area') || slug.includes('pressure') || slug.includes('energy') || slug.includes('data-units')))) {
    return {
      formulaTitle: 'International System of Units (SI) Dimensional Conversion',
      formula: 'Value_Target = Value_Source * ConversionFactor | Temperature: °F = (°C * 9/5) + 32 | K = °C + 273.15',
      methodology: 'Unit conversion applies exact dimensional analysis. Inputs are normalized to base SI units (meters, kilograms, seconds, kelvin, bytes) using international defining constants (e.g. 1 inch = exactly 0.0254 meters; 1 pound avoirdupois = exactly 0.45359237 kg) before projecting into target units.',
      example: {
        title: 'Engineering Length & Speed Conversion Example',
        input: 'Speed: 75.0 Miles per Hour (mph)',
        output: '120.70 Kilometers per Hour (km/h) | 33.53 Meters per Second (m/s) | 65.17 Knots',
        explanation: 'Calculated as: 75 * 1.609344 = 120.7008 km/h. Converted to m/s: 120.7008 / 3.6 = 33.528 m/s.'
      },
      faqs: [
        {
          question: 'What is the exact conversion factor between inches and centimeters?',
          answer: 'Under the 1959 International Yard and Pound Agreement, 1 inch is defined as exactly 2.54 centimeters (or 25.4 millimeters).'
        },
        {
          question: 'How does a Megabyte (MB) differ from a Mebibyte (MiB)?',
          answer: 'A Megabyte (MB) uses decimal standard base-10: 1 MB = 1,000,000 bytes (common in storage drive marketing). A Mebibyte (MiB) uses binary base-2: 1 MiB = 2^20 = 1,048,576 bytes (used by operating systems like Windows).'
        },
        {
          question: 'How do you convert Celsius to Fahrenheit quickly in your head?',
          answer: 'Double the Celsius temperature, subtract 10%, and add 32. For example, for 20°C: 20 * 2 = 40; 40 - 4 = 36; 36 + 32 = 68°F.'
        }
      ],
      standardsNote: 'Complies with NIST Special Publication 811 Guide for the Use of the International System of Units (SI) and BIPM SI Brochure 9th Edition.'
    }
  }

  // 32. SEO, SERP, META TAGS & WEBMASTER TOOLS
  if (cat === 'seo-website' || slug.includes('seo') || slug.includes('meta-tag') || slug.includes('sitemap') || slug.includes('serp') || slug.includes('keyword') || slug.includes('robots')) {
    return {
      formulaTitle: 'Google SERP Pixel Width Constraints & OpenGraph Protocol',
      formula: 'Title Tag Limit: ≤ 580px (~55-60 characters) | Meta Description: 960px (~150-160 characters) | OpenGraph Image: 1200 x 630 px (1.91:1 ratio)',
      methodology: 'Search engine ranking and click-through rates depend on search snippet optimization. Search engines measure title lengths in pixels rather than character counts (e.g. a capital "W" occupies much more width than a lowercase "i"). Structured schemas (JSON-LD) grant enhanced rich results in SERP listings.',
      example: {
        title: 'High-CTR Title Tag & Meta Description Optimization',
        input: 'Tool Name: PDF Merger | Category: PDF Tools',
        output: 'Title: "PDF Merger - Free & Instant Online | TTech" (42 chars / 448px) | Description: "Merge multiple PDF files into one clean document online. 100% free, private in-browser tool with zero registration required." (128 chars / 820px)',
        explanation: 'Front-loads primary search keywords, includes strong trust and action modifiers, and prevents truncation on mobile and desktop viewports.'
      },
      faqs: [
        {
          question: 'What is the optimal character length for an SEO title tag?',
          answer: 'Keep title tags between 50 and 60 characters. Google desktop SERPs truncate titles wider than 580 pixels, and mobile devices truncate at approximately 55-58 characters. Front-load your most important target keyword in the first 35 characters.'
        },
        {
          question: 'Do meta descriptions directly impact Google search rankings?',
          answer: 'Meta descriptions are not a direct algorithmic ranking factor, but they are the single most important factor determining your organic Click-Through Rate (CTR). A compelling description with clear benefit statements dramatically increases organic clicks.'
        },
        {
          question: 'What are the recommended dimensions for OpenGraph social share cards?',
          answer: 'Use 1200 x 630 pixels with a 1.91:1 aspect ratio. Keep important logos and text centered within the 1200 x 600 safe zone to prevent edge cropping on Facebook, LinkedIn, and X (Twitter).'
        },
        {
          question: 'What is IndexNow and how does it speed up search indexing?',
          answer: 'IndexNow is an open protocol supported by Bing, Yandex, and Seznam that allows website owners to instantly notify search engines whenever content is created, updated, or deleted, bypassing traditional sitemap crawl queues.'
        }
      ],
      standardsNote: 'Compliant with Open Graph Protocol (OGP), Google Search Central SEO Guidelines, and Bing Webmaster Guidelines.'
    }
  }

  // 33. DYNAMIC INTELLIGENT FALLBACK FOR ANY OTHER TOOL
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


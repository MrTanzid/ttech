# TTech - Free Online Tools for Everyday Tasks

A fast, modern, accessible, and privacy-focused multi-category online tools directory and utility platform.

TTech features a refined surface palette with dark and light mode support, responsive layouts, quick keyboard navigation (`Ctrl+K`), and **100% client-side privacy** for supported file and computation operations.

---

## 🛠️ Complete Tool Architecture & Features

- **426 Canonical Tools / 448 Category Listings**: Every single tool requested in the specification is implemented and discoverable.
- **15 Organized Categories**:
  1. `Calculators` (Mortgage, Loans, Taxes, Tip, Scientific, BMI, Calories, etc.)
  2. `Date & Time` (Age, Date Difference, Timezones, Working Hours, Timestamps)
  3. `Text & Writing` (Word & Character Counter, Case Converter, Diff Checker, Text Cleaner)
  4. `PDF & Documents` (Merge, Compress, Rotate, Watermark, Image to PDF via `pdf-lib`)
  5. `Image Tools` (Compressor, Resizer, Format Converter, Base64, EXIF Viewer via HTML5 Canvas)
  6. `File Conversion` (ZIP Archiver & Extractor via `JSZip`, CSV ↔ JSON via `PapaParse`, Checksums)
  7. `Developer Tools` (JSON Formatter/TS Generator, Code Beautifiers, Regex Tester, JWT Decoder, Hashes, UUID/ULID)
  8. `Unit Converters` (Length, Weight, Temperature, Area, Volume, Speed, Cooking, Data)
  9. `Generators` (Wi-Fi/URL/vCard QR Codes, Code 128/EAN-13/UPC Barcodes, CSS Box Shadow & Gradients, Fake Data)
  10. `SEO & Website Tools` (SERP Snippet Preview, Meta Pixel Counter, Keyword Density, Robots.txt, Sitemap, DNS/HTTP/IP Checkers)
  11. `Business & Work Tools` (Interactive Invoices/Receipts with PDF export, Profit Margins, Break-even, Freelance Rates, Email Signatures)
  12. `Education & Learning` (GPA & Weighted Grade Calculators, Pomodoro Timer, Flashcards, APA/MLA Citations, Periodic Table, Typing Test)
  13. `Everyday Life` (Bill Splitter, Fuel & Mileage, Rent Affordability, Paint/Flooring/Concrete Calculators, Recipe Scaler, Pet Ages)
  14. `Social Media Tools` (YouTube/Instagram/TikTok/LinkedIn Resizers, Tweet Counter & Thread Splitter, Hashtag & Bio Generators)
  15. `Privacy & Security` (Diceware Passphrases, AES-256-GCM Web Crypto Encryption, SHA-256 Checksums, PII Redaction, EXIF Scrubber)

---

## 🚀 Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design tokens (`--surface-1`, `--surface-2`, `--surface-3`, `--border`, `--primary`)
- **Icons**: Lucide React
- **Libraries**:
  - `pdf-lib` (Client-side PDF manipulation)
  - `jszip` (Client-side ZIP compression and extraction)
  - `papaparse` (High-performance CSV parsing and export)
  - `qrcode` (High-resolution QR code generator)
  - `jsbarcode` (Standard 1D barcodes: Code 128, EAN-13, UPC-A, Code 39)
  - Web Crypto API (Native AES-256-GCM encryption, PBKDF2 key derivation, SHA-256 hashing)

---

## 🏃 Getting Started

### Prerequisites

- Node.js 18+ (tested on Node.js v24)
- npm, pnpm, or yarn

### Installation

```bash
# Clone or navigate to the repository
cd d:/Code/Tools

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Test

To verify that all 431 specification tool items and all 15 categories are present and mapped:

```bash
npm test
```

### Production Build

```bash
npm run build
npm start
```

---

## 🌐 Deployment (Vercel & Netlify)

The codebase is pre-configured and ready for one-click deployment on both Vercel and Netlify.

### Deploying to Vercel

1. Push your code to GitHub, GitLab, or Bitbucket.
2. In the [Vercel Dashboard](https://vercel.com/new), click **Add New Project** and select your repository.
3. Vercel automatically detects Next.js using the included `vercel.json`.
4. (Optional) Add your environment variables from `.env.example` in the **Environment Variables** panel:
   * `NEXT_PUBLIC_APP_URL`: `https://www.ttech.bond`
   * `WHOIS_API_KEY`: (Optional) Your WhoisXML API key
5. Click **Deploy**. All 462 static routes will be built and distributed globally across Vercel Edge Network.

### Deploying to Netlify

1. In the [Netlify Dashboard](https://app.netlify.com/), click **Add new site** > **Import an existing project**.
2. Select your repository. Netlify detects the included `netlify.toml` file with the official `@netlify/plugin-nextjs`.
3. Set the build command to `npm run build` and publish directory to `.next`.
4. (Optional) Add environment variables in **Site configuration** > **Environment variables**.
5. Click **Deploy site**.

---

## 🛡️ Security & Privacy

- **Client-Side Processing**: PDF files, images, CSVs, and encryption passwords never leave your browser.
- **SSRF Protection**: All network diagnostic endpoints (`/api/seo/dns`, `/api/seo/http-check`, `/api/seo/ip-lookup`) enforce strict private IPv4/IPv6 address blocking and hostname validation.
- **US Conventions**: Pre-configured with USD (`$`), US customary units (miles, feet, gallons, lbs), and US standard financial calculations.
- **Production Domain**: [https://www.ttech.bond](https://www.ttech.bond)
- **Support Contact**: [support@ttech.bond](mailto:support@ttech.bond)


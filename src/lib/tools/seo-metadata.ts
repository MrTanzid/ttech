import { ToolItem } from './types'

// Ultra high-CTR title tag generator: Front-load keyword, ensure <= 58 chars to eliminate SERP truncation
export function buildToolTitleTag(tool: ToolItem): string {
  const brand = ' | TTech'
  const maxLen = 58
  if (tool.seoTitle) {
    const withBrand = tool.seoTitle.includes('TTech') ? tool.seoTitle : `${tool.seoTitle}${brand}`
    if (withBrand.length <= maxLen) return withBrand
    return `${tool.seoTitle.slice(0, maxLen - brand.length).trim()}${brand}`
  }

  const cat = tool.primaryCategory
  const lowerName = tool.name.toLowerCase()

  // Clean primary name if name has redundant secondary titles joined by &
  let primaryName = tool.name
  if (primaryName.length > 34 && primaryName.includes(' & ')) {
    primaryName = primaryName.split(' & ')[0].trim()
  }

  // Choose the most compelling active intent modifier by tool category
  let modifier = '(Free Online)'
  if (cat === 'pdf-documents' || lowerName.includes('pdf')) {
    modifier = '(100% Free & Private)'
  } else if (lowerName.includes('calculator') || cat === 'calculators') {
    modifier = '(Free & Instant Online)'
  } else if (lowerName.includes('converter') || cat === 'file-conversion') {
    modifier = '(Free Online Converter)'
  } else if (lowerName.includes('generator') || cat === 'generators') {
    modifier = '(Free Online Generator)'
  } else if (lowerName.includes('downloader') || lowerName.includes('thumbnail')) {
    modifier = '(Free HD Download)'
  } else if (cat === 'developer-tools') {
    modifier = '(Free Online Dev Tool)'
  } else if (cat === 'social-media') {
    modifier = '(Free Online)'
  }

  // 1. Try primaryName + modifier + brand
  let candidate = `${primaryName} ${modifier}${brand}`
  if (candidate.length <= maxLen) return candidate

  // 2. Try compact active modifiers if primaryName is longer
  const compactModifiers = ['(Free & Fast)', '(Free Online)', '(100% Free)', '(Free)', 'Online']
  for (const mod of compactModifiers) {
    candidate = `${primaryName} ${mod}${brand}`
    if (candidate.length <= maxLen) return candidate
  }

  // 3. Fallback to primaryName + brand if primaryName is near maxLen
  candidate = `${primaryName}${brand}`
  if (candidate.length <= maxLen) return candidate

  // 4. Hard safety clamp (preserving brand)
  const available = maxLen - brand.length
  return `${primaryName.slice(0, available).trim()}${brand}`
}

// Front-loaded, active-intent meta description strictly sized between 70 and 150 characters
export function buildToolMetaDescription(tool: ToolItem): string {
  const baseDesc = tool.description.replace(/\.$/, '').trim()
  const lowerName = tool.name.toLowerCase()
  const cat = tool.primaryCategory

  let actionVerb = 'Use the free online'
  if (lowerName.includes('calculator') || cat === 'calculators') {
    actionVerb = 'Calculate with the free online'
  } else if (lowerName.includes('converter') || cat === 'file-conversion') {
    actionVerb = 'Convert files with the free online'
  } else if (lowerName.includes('generator') || cat === 'generators') {
    actionVerb = 'Generate assets with the free online'
  } else if (lowerName.includes('downloader') || lowerName.includes('thumbnail')) {
    actionVerb = 'Download media with the free'
  } else if (lowerName.includes('analyzer') || lowerName.includes('counter')) {
    actionVerb = 'Analyze instantly with the free'
  } else if (cat === 'pdf-documents') {
    actionVerb = 'Process documents with the free'
  }

  const suffixFull = '100% free, private & instant online tool with zero signup.'
  const suffixMed = '100% free, private in-browser tool with zero signup.'
  const suffixShort = '100% free, private in-browser tool.'

  // Attempt 1: Action + Base + suffixShort (Fits nicely between 110 and 150)
  let candidate = `${actionVerb} ${tool.name}. ${baseDesc}. ${suffixShort}`
  if (candidate.length >= 70 && candidate.length <= 150) return candidate

  // Attempt 2: Base + suffixMed
  candidate = `${baseDesc}. ${suffixMed}`
  if (candidate.length >= 70 && candidate.length <= 150) return candidate

  // Attempt 3: Base + suffixFull
  candidate = `${baseDesc}. ${suffixFull}`
  if (candidate.length >= 70 && candidate.length <= 150) return candidate

  // Attempt 4: Trim base cleanly at word boundary + suffixShort
  if (baseDesc.length + suffixShort.length + 2 > 150) {
    const budget = 150 - (suffixShort.length + 2)
    let trimmed = baseDesc.slice(0, budget)
    const lastSpace = trimmed.lastIndexOf(' ')
    if (lastSpace > 35) {
      trimmed = trimmed.slice(0, lastSpace).replace(/[,;:]+$/, '').trim()
    }
    candidate = `${trimmed}. ${suffixShort}`
    if (candidate.length <= 150 && candidate.length >= 70) return candidate
  }

  // Attempt 5: If candidate is too short (< 70)
  if (candidate.length < 70) {
    candidate = `${baseDesc}. Fast, 100% free, private online tool with zero signup.`
  }

  // Final safety clamp: ensure strictly <= 150 characters
  if (candidate.length > 150) {
    candidate = candidate.slice(0, 149).replace(/[,; ]+\S*$/, '') + '.'
  }

  return candidate
}

// Active search keywords generator
export function buildToolKeywords(tool: ToolItem, categoryName: string): string[] {
  const lowerName = tool.name.toLowerCase()
  const cat = tool.primaryCategory

  const baseKeywords = [...tool.keywords]
  const activeKeywords = [
    tool.name,
    `${tool.name} online`,
    `free ${tool.name}`,
    `${tool.name} free online`,
    `best online ${tool.name}`,
    `instant ${tool.name}`,
    `${tool.name} no sign up`,
    `${tool.name} without software`,
    'client-side tool',
    'ttech tools',
    categoryName
  ]

  if (cat === 'pdf-documents' || lowerName.includes('pdf')) {
    activeKeywords.push(
      'free pdf tool',
      'client side pdf',
      'no file upload',
      'private pdf editor',
      'convert pdf in browser',
      'secure document processing'
    )
  }

  if (cat === 'calculators' || lowerName.includes('calculator')) {
    activeKeywords.push(
      `${tool.name} formula`,
      `${tool.name} breakdown`,
      'instant calculation',
      'online calculation tool',
      'how to calculate'
    )
  }

  if (cat === 'developer-tools') {
    activeKeywords.push(
      'developer utility',
      'online dev tool',
      'typescript tool',
      'offline code tool',
      'programming utility'
    )
  }

  if (cat === 'social-media') {
    activeKeywords.push(
      'social media tool',
      'content creator utility',
      'viral social tool',
      'online media generator'
    )
  }

  if (cat === 'file-conversion' || lowerName.includes('converter')) {
    activeKeywords.push(
      'online file converter',
      'instant document conversion',
      'batch file converter',
      'free format converter'
    )
  }

  if (cat === 'privacy-security' || lowerName.includes('security') || lowerName.includes('privacy') || lowerName.includes('synthid') || lowerName.includes('encrypt') || lowerName.includes('exif')) {
    activeKeywords.push(
      'client-side privacy',
      'zero server upload',
      'in-browser privacy tool',
      'data protection utility',
      'local file security',
      'secure browser utility',
      'private offline tool'
    )
  }

  return Array.from(new Set([...baseKeywords, ...activeKeywords])).filter(Boolean)
}

// Dynamic HowTo schema steps tailored to tool category
export function getHowToSteps(tool: ToolItem) {
  const lowerName = tool.name.toLowerCase()
  const cat = tool.primaryCategory

  if (cat === 'pdf-documents' || cat === 'file-conversion' || lowerName.includes('converter')) {
    return [
      {
        '@type': 'HowToStep',
        'position': 1,
        'name': 'Select or Drop File',
        'text': 'Choose your file from your device or drag and drop it directly into the tool.'
      },
      {
        '@type': 'HowToStep',
        'position': 2,
        'name': 'Instant In-Browser Processing',
        'text': 'The file is converted or processed locally in your browser memory via WebAssembly without uploading to any remote server.'
      },
      {
        '@type': 'HowToStep',
        'position': 3,
        'name': 'Download Converted File',
        'text': 'Save your converted, high-quality document directly to your device with one click.'
      }
    ]
  }

  if (cat === 'calculators' || lowerName.includes('calculator')) {
    return [
      {
        '@type': 'HowToStep',
        'position': 1,
        'name': 'Enter Numerical Values',
        'text': 'Input your figures, loan terms, percentages, or parameters in the input fields.'
      },
      {
        '@type': 'HowToStep',
        'position': 2,
        'name': 'Review Instant Calculations',
        'text': 'Formulas execute in real time inside your browser sandbox, providing an interactive breakdown.'
      },
      {
        '@type': 'HowToStep',
        'position': 3,
        'name': 'Copy or Export Report',
        'text': 'Copy key summary metrics or print the complete calculation breakdown.'
      }
    ]
  }

  if (cat === 'developer-tools' || cat === 'text-writing') {
    return [
      {
        '@type': 'HowToStep',
        'position': 1,
        'name': 'Paste Input Data or Code',
        'text': 'Paste your raw JSON, code snippet, prompt, or text into the editor window.'
      },
      {
        '@type': 'HowToStep',
        'position': 2,
        'name': 'Transform & Validate',
        'text': 'The client engine immediately parses, formats, validates, or counts tokens in real time.'
      },
      {
        '@type': 'HowToStep',
        'position': 3,
        'name': 'Copy Formatted Output',
        'text': 'Copy the clean code, generated schema, or analysis results to your clipboard.'
      }
    ]
  }

  if (cat === 'generators') {
    return [
      {
        '@type': 'HowToStep',
        'position': 1,
        'name': 'Configure Options',
        'text': 'Adjust styling parameters, entropy length, or dimensions using the interactive controls.'
      },
      {
        '@type': 'HowToStep',
        'position': 2,
        'name': 'Live Preview & Verify',
        'text': 'Inspect the generated asset or CSS styling in the real-time preview canvas.'
      },
      {
        '@type': 'HowToStep',
        'position': 3,
        'name': 'Copy Code or Download',
        'text': 'Copy generated CSS code or download the high-resolution vector/image file.'
      }
    ]
  }

  if (lowerName.includes('thumbnail') || lowerName.includes('downloader')) {
    return [
      {
        '@type': 'HowToStep',
        'position': 1,
        'name': 'Paste Media Link',
        'text': 'Enter or paste the video URL or link into the input field.'
      },
      {
        '@type': 'HowToStep',
        'position': 2,
        'name': 'Select Resolution',
        'text': 'Choose your preferred quality (Full HD 1080p, High Quality, or Standard).'
      },
      {
        '@type': 'HowToStep',
        'position': 3,
        'name': 'Download Thumbnail',
        'text': 'Click download to save the uncompressed cover image directly to your local files.'
      }
    ]
  }

  return [
    {
      '@type': 'HowToStep',
      'position': 1,
      'name': 'Input Values',
      'text': 'Enter or paste your parameters into the input fields above.'
    },
    {
      '@type': 'HowToStep',
      'position': 2,
      'name': 'Calculate Results',
      'text': 'View instant, real-time calculations computed entirely in your local browser sandbox.'
    },
    {
      '@type': 'HowToStep',
      'position': 3,
      'name': 'Copy or Export',
      'text': 'Copy, download, or save your calculated output with one click.'
    }
  ]
}


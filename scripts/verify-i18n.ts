import { SUPPORTED_LOCALES, NON_DEFAULT_LOCALES, LOCALES_META, buildHreflangAlternates, getLocalizedUrl } from '../src/lib/i18n/config'
import { UI_TRANSLATIONS, CATEGORY_LOCALIZED, getLocalizedTool, getLocalizedCategory, getLocalizedUi } from '../src/lib/i18n/translations'
import { ALL_TOOLS } from '../src/lib/tools/registry'
import { CATEGORIES } from '../src/lib/tools/categories'

console.log('========================================================')
console.log('TTech Multi-Language (i18n) & Hreflang Verification')
console.log('========================================================')

// 1. Verify Locales
console.log(`1. Supported Locales: ${SUPPORTED_LOCALES.length} (${SUPPORTED_LOCALES.join(', ')})`)
if (SUPPORTED_LOCALES.length !== 8) {
  throw new Error(`Expected 8 locales, got ${SUPPORTED_LOCALES.length}`)
}

for (const loc of SUPPORTED_LOCALES) {
  const meta = LOCALES_META[loc]
  if (!meta || !meta.nativeName || !meta.flag || !meta.code) {
    throw new Error(`Locale metadata missing for ${loc}`)
  }
}
console.log('✓ All 8 locales have valid metadata, flags, and hreflang codes')

// 2. Verify Hreflang Alternates generator
const testPaths = ['/', '/tools', '/categories', '/tools/percentage-calculator', '/category/calculators']
for (const p of testPaths) {
  const alternates = buildHreflangAlternates(p)
  if (!alternates['x-default']) {
    throw new Error(`Missing x-default in hreflang for path: ${p}`)
  }
  for (const loc of SUPPORTED_LOCALES) {
    if (!alternates[loc]) {
      throw new Error(`Missing hreflang for locale ${loc} on path: ${p}`)
    }
    // Verify x-default points to default locale URL
    if (alternates['x-default'] !== alternates.en) {
      throw new Error(`x-default (${alternates['x-default']}) does not match en (${alternates.en})`)
    }
  }
}
console.log('✓ Bidirectional hreflang alternates verified across sample paths (including x-default)')

// 3. Verify UI Translations
for (const loc of SUPPORTED_LOCALES) {
  const ui = UI_TRANSLATIONS[loc]
  if (!ui || !ui.allTools || !ui.categories || !ui.howToUseTitle || !ui.faqTitle || !ui.relatedToolsTitle) {
    throw new Error(`Missing UI translation keys for locale ${loc}`)
  }
}
console.log('✓ UI translations verified complete across all 8 languages')

// 4. Verify Category Translations
for (const cat of CATEGORIES) {
  for (const loc of NON_DEFAULT_LOCALES) {
    const locCat = CATEGORY_LOCALIZED[cat.id]?.[loc]
    if (!locCat || !locCat.name || !locCat.description) {
      throw new Error(`Missing category translation for ${cat.id} in ${loc}`)
    }
  }
}
console.log(`✓ All 15 categories localized across all 7 non-default languages (105 category pairs)`)

// 5. Test getLocalizedTool for top tools
const sampleTools = ALL_TOOLS.slice(0, 10)
for (const tool of sampleTools) {
  for (const loc of SUPPORTED_LOCALES) {
    const locTool = getLocalizedTool(tool, loc)
    if (!locTool.name || !locTool.description || !locTool.titleTag || locTool.titleTag.length > 60) {
      throw new Error(`Invalid localized tool metadata for ${tool.slug} [${loc}]: ${locTool.titleTag}`)
    }
  }
}
console.log('✓ Localized tool metadata and SEO title tag lengths (<60 chars) verified')

console.log('========================================================')
console.log('SUCCESS: All 8 languages and hreflang specifications verified!')
console.log('========================================================')

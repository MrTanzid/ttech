import { ALL_TOOLS } from '../src/lib/tools/registry'

const engines: Record<string, { count: number; subTypes: Set<string>; tools: { name: string; slug: string; subType?: string }[] }> = {}

ALL_TOOLS.forEach(t => {
  if (!engines[t.engine]) {
    engines[t.engine] = { count: 0, subTypes: new Set(), tools: [] }
  }
  engines[t.engine].count++
  engines[t.engine].subTypes.add(t.subType || t.slug)
  engines[t.engine].tools.push({ name: t.name, slug: t.slug, subType: t.subType })
})

console.log('=== ENGINE MAPPINGS ===')
for (const [eng, data] of Object.entries(engines)) {
  console.log(`\nEngine: ${eng} (${data.count} tools, ${data.subTypes.size} subTypes)`)
  console.log('Subtypes/Slugs:', Array.from(data.subTypes).join(', '))
}


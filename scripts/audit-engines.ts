import { ALL_TOOLS } from '../src/lib/tools/registry'
import fs from 'fs'
import path from 'path'

const enginesDir = path.join(process.cwd(), 'src/components/tools/engines')
const engines = fs.readdirSync(enginesDir)

const engineFiles: Record<string, string> = {}
for (const f of engines) {
  if (f.endsWith('.tsx')) {
    engineFiles[f.replace('Engine.tsx', '').toLowerCase()] = fs.readFileSync(path.join(enginesDir, f), 'utf8')
  }
}

const missing: { engine: string; name: string; slug: string; subType?: string; desc: string }[] = []

for (const tool of ALL_TOOLS) {
  const eng = tool.engine.toLowerCase()
  const content = engineFiles[eng] || ''
  const sub = tool.subType || ''
  const slug = tool.slug

  const hasSlug = content.includes(`'${slug}'`) || content.includes(`"${slug}"`)
  const hasSub = sub ? (content.includes(`'${sub}'`) || content.includes(`"${sub}"`)) : false

  if (!hasSlug && !hasSub) {
    missing.push({ engine: tool.engine, name: tool.name, slug: tool.slug, subType: tool.subType, desc: tool.description })
  }
}

console.log('Total unhandled tools:', missing.length)
const byEngine: Record<string, typeof missing> = {}
for (const m of missing) {
  byEngine[m.engine] = byEngine[m.engine] || []
  byEngine[m.engine].push(m)
}
for (const [e, tools] of Object.entries(byEngine)) {
  console.log(`\n=== Engine: ${e} (${tools.length} tools) ===`)
  for (const t of tools) {
    console.log(`  - ${t.name} (slug: ${t.slug}, subType: ${t.subType})`)
  }
}

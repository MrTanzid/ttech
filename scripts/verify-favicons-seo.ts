async function main() {
  const res = await fetch('http://localhost:3000/')
  const html = await res.text()

  console.log('--- HEAD LINK TAGS ---')
  const linkMatches = html.match(/<link[^>]+>/g) || []
  linkMatches
    .filter(l => l.includes('icon') || l.includes('manifest'))
    .forEach(l => console.log(' ', l))

  console.log('\n--- STRUCTURED DATA LOGO ---')
  const jsonLdMatches = html.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g) || []
  for (const m of jsonLdMatches) {
    const raw = m.replace(/<script[^>]*>/, '').replace(/<\/script>/, '')
    try {
      const parsed = JSON.parse(raw)
      const graph = parsed['@graph'] || [parsed]
      const org = graph.find((x: any) => x['@type'] === 'Organization')
      if (org && org.logo) {
        console.log('Found Organization logo:')
        console.log(JSON.stringify(org.logo, null, 2))
      }
    } catch {}
  }
}

main().catch(console.error)

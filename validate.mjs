import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const pkgPath = 'C:/Users/ht/.dsh/profiles/desktop/node_modules/@deepseek-ai/dsh-plugin-market-index/lib/index.js'
const { parseMarketIndex, marketInstallTarget } =
  await import(pathToFileURL(pkgPath).href)

const raw = readFileSync(process.argv[2], 'utf8')
const value = JSON.parse(raw)
const indexUrl = 'https://raw.githubusercontent.com/Jake123-arch/dsh/main/index.json'

try {
  const index = parseMarketIndex(value, indexUrl)
  console.log('VALID: format', index.format, '| title', JSON.stringify(index.title))
  console.log('plugins:', index.plugins.length)
  for (const p of index.plugins) {
    const v = p.versions[0]
    const target = marketInstallTarget(p.name, v)
    console.log('  -', p.name, v.version, '->', target.spec, target.registry ?? '', '| category:', p.metadata.category, '| labels:', p.metadata.labels.join(','))
  }
} catch (e) {
  console.error('INVALID:', e.constructor.name, '| path:', e.path, '| reason:', e.reason ?? e.message)
  process.exit(1)
}

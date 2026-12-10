// Règle du projet : pas de suite de classes Tailwind répétée.
// Ce script repère les attributs class identiques (au moins 2 utilitaires Tailwind,
// hors composants de src/style.css) présents plusieurs fois dans les fichiers HTML.
// Usage : npm run check:classes
import { readFileSync, readdirSync } from 'node:fs'

const css = readFileSync('src/style.css', 'utf8')
const components = new Set([...css.matchAll(/@utility\s+([\w-]+?)(-\*)?\s*\{/g)].map((m) => m[1]))
const isComponent = (c) => components.has(c) || [...components].some((n) => c.startsWith(n + '-') && components.has(n))

const files = [
  ...readdirSync('.').filter((f) => f.endsWith('.html')),
  ...readdirSync('pages').filter((f) => f.endsWith('.html')).map((f) => `pages/${f}`),
  ...readdirSync('partials').map((f) => `partials/${f}`),
]

const seen = new Map()
for (const file of files) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const [, value] of line.matchAll(/\sclass="([^"]+)"/g)) {
      const classes = value.trim().split(/\s+/).sort()
      if (classes.filter((c) => !isComponent(c)).length < 2) continue
      const key = classes.join(' ')
      if (!seen.has(key)) seen.set(key, [])
      seen.get(key).push(`${file}:${i + 1}`)
    }
  })
}

const dupes = [...seen].filter(([, where]) => where.length > 1)
if (!dupes.length) {
  console.log('✓ Aucune suite de classes répétée.')
} else {
  console.log('✗ Classes répétées, à transformer en @utility dans src/style.css :\n')
  for (const [key, where] of dupes) console.log(`  "${key}"\n    ${where.join('\n    ')}\n`)
  process.exitCode = 1
}

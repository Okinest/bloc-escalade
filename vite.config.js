import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Les 5 écrans du site (+ la page de référence du design system).
// index.html reste à la racine, les autres pages sont rangées dans pages/.
const pages = ['index', 'pages/planning', 'pages/reservation', 'pages/espace', 'pages/contact', 'pages/design-system']

// Mini-plugin : remplace <!-- include: header.html --> par le contenu de partials/header.html.
// Ça évite de recopier le header, le footer et le <head> dans chaque page.
function htmlPartials() {
  const dir = resolve(import.meta.dirname, 'partials')
  const include = (html) =>
    html.replace(/<!--\s*include:\s*([\w.-]+)\s*-->/g, (_, file) =>
      include(readFileSync(resolve(dir, file), 'utf8'))
    )
  return {
    name: 'html-partials',
    transformIndexHtml: { order: 'pre', handler: include },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(dir)) server.ws.send({ type: 'full-reload' })
    },
  }
}

export default defineConfig({
  // Pour GitHub Pages, mettre base: '/nom-du-repo/'. Inutile sur Netlify ou Vercel.
  base: '/',
  plugins: [htmlPartials(), tailwindcss()],
  build: {
    rolldownOptions: {
      input: Object.fromEntries(pages.map((p) => [p.replace('pages/', ''), resolve(import.meta.dirname, `${p}.html`)])),
    },
  },
})

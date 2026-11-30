// Renders the link-preview images (1200 × 630) into public/og/.
// Run: npm run og   (re-run whenever titles or copy below change)
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const out = resolve(here, '../public/og')
mkdirSync(out, { recursive: true })
const template = pathToFileURL(resolve(here, 'og/template.html')).href

const pages = [
  {
    id: 'home',
    kicker: 'Portfolio / 2026',
    title: 'Fahrul <em>Irsyad</em>',
    sub: 'Frontend developer. Interfaces for hospital billing desks, plant shops and support queues.',
    path: '/',
    p: 0,
    label: 'INDEX',
  },
  {
    id: 'now',
    kicker: 'Now',
    title: 'Now<em>.</em>',
    sub: 'What I am working on, building, learning and playing at the moment.',
    path: '/now/',
    p: 0.38,
    label: 'NOW',
  },
  {
    id: 'lab',
    kicker: 'Invitation Lab',
    title: 'Invitations <em>that move</em>',
    sub: 'Animated wedding invitations, drawn entirely in code. Every name and date in them is fictional.',
    path: '/lab/',
    p: 0.42,
    label: 'LAB',
    theme: 'ink',
  },
  {
    id: 'colophon',
    kicker: 'Colophon',
    title: 'Colophon <em>&amp; uses</em>',
    sub: 'How this site is made: type, colour, design decisions and the stack behind the ruler.',
    path: '/colophon/',
    p: 0.7,
    label: 'STACK',
  },
]

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const pg of pages) {
  const q = new URLSearchParams(Object.entries(pg).map(([k, v]) => [k, String(v)]))
  await page.goto(`${template}?${q}`)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path: resolve(out, `${pg.id}.png`) })
  console.log('og', pg.id)
}
await browser.close()

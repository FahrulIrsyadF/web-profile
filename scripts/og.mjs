// Renders the link-preview images (1200 × 630, centre-weighted for square crops) into public/og/.
// Run: npm run og   (re-run whenever titles or copy below change)
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const out = resolve(here, '../public/og')
mkdirSync(out, { recursive: true })
const template = pathToFileURL(resolve(here, 'og/template.html')).href

// title: lines split by "|", <em> for the serif accent. p: where the page sits on the ruler (0..1).
// Keep the important parts short: WhatsApp Desktop shows only a centred square of the card.
const pages = [
  { id: 'home', kicker: 'Frontend Developer', title: 'Fahrul|<em>Irsyad</em>', path: '/', p: 0, label: 'INDEX' },
  { id: 'now', kicker: 'Fahrul Irsyad Fianto', title: 'Now<em>.</em>', size: 190, path: '/now/', p: 0.38, label: 'NOW', corner: 'Now / 2026' },
  {
    id: 'lab',
    kicker: 'Invitation Lab',
    title: 'Invitations|<em>that move</em>',
    path: '/lab/',
    p: 0.41,
    label: 'LAB',
    theme: 'ink',
    corner: 'After hours',
  },
  { id: 'colophon', kicker: 'How this site is made', title: 'Colophon|<em>&amp; uses</em>', path: '/colophon/', p: 0.7, label: 'STACK', corner: 'Colophon' },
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

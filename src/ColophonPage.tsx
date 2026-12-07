import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { reducedMotion } from './lib/scroll'
import { useT, type T } from './lib/i18n'
import { uses } from './data/profile'
import { Shell } from './Shell'
import { SectionHead } from './components/SectionHead'
import { Footer } from './components/Contact'

const hasUses = uses.some((g) => g.items.length > 0)

const SECTIONS = [
  { id: 'top', label: 'Colophon' },
  { id: 'type', label: { en: 'Type', id: 'Huruf' } },
  { id: 'colour', label: { en: 'Colour', id: 'Warna' } },
  { id: 'decisions', label: { en: 'Decisions', id: 'Keputusan' } },
  { id: 'stack', label: 'Stack' },
  ...(hasUses ? [{ id: 'uses', label: 'Uses' }] : []),
]

const FONTS: { name: string; family: string; by: T; role: T; sample: T; italic?: boolean; variable: boolean }[] = [
  {
    name: 'Geist',
    family: 'var(--sans)',
    by: { en: 'by Vercel · SIL OFL', id: 'oleh Vercel · SIL OFL' },
    role: { en: 'Everything you read', id: 'Untuk semua teks yang kamu baca' },
    sample: { en: 'The ruler is the menu.', id: 'Penggaris ini menunya.' },
    variable: true,
  },
  {
    name: 'Geist Mono',
    family: 'var(--mono)',
    by: { en: 'by Vercel · SIL OFL', id: 'oleh Vercel · SIL OFL' },
    role: { en: 'Numbers, labels, readouts', id: 'Angka, label, dan penunjuk' },
    sample: '047 · 13.40 m · Rp 210.000',
    variable: true,
  },
  {
    name: 'Instrument Serif',
    family: 'var(--serif)',
    by: { en: 'by Instrument · SIL OFL', id: 'oleh Instrument · SIL OFL' },
    role: { en: 'One accent word per heading', id: 'Satu kata penekanan di setiap judul' },
    sample: { en: 'rebuilt small', id: 'versi mini' },
    italic: true,
    variable: false,
  },
]

const COLOURS: { name: T; hex: string; use: T; dark?: boolean }[] = [
  { name: { en: 'Paper', id: 'Kertas' }, hex: '#EEEDE7', use: { en: 'Background in light mode, text in dark', id: 'Latar di mode terang, teks di mode gelap' } },
  { name: { en: 'Ink', id: 'Tinta' }, hex: '#141413', use: { en: 'Text in light mode, background in dark', id: 'Teks di mode terang, latar di mode gelap' }, dark: true },
  { name: 'Vermilion', hex: '#E8461E', use: { en: 'Only what is measured, live or tappable', id: 'Hanya untuk yang diukur, live, atau bisa diketuk' } },
  { name: { en: 'Signal green', id: 'Hijau sinyal' }, hex: '#4F9A5C', use: { en: 'Resolved, in session, in court', id: 'Resolved, sedang praktik, bola masuk' } },
  { name: { en: 'Amber', id: 'Kuning' }, hex: '#C9962F', use: { en: 'Pending, starting soon', id: 'Pending, segera mulai' } },
]

const DECISIONS: { k: T; v: T; link?: { href: string; label: string } }[] = [
  {
    k: { en: 'The scrollbar is the menu', id: 'Scrollbar sebagai menu' },
    v: {
      en: 'Every page has a scrollbar and almost nobody designs one. The idea of a ruler on the edge comes from FigCraft by ArtCraft. This one adds a magnifier that swells with your speed, a rolling readout, section marks you can jump to, and dragging on touch.',
      id: 'Setiap halaman pasti punya scrollbar, tapi hampir tidak ada yang mau repot mendesainnya. Ide penggaris di tepi layar ini terinspirasi dari FigCraft buatan ArtCraft. Di versi ini saya menambahkan efek kaca pembesar yang ikut membesar sesuai kecepatan scroll, angka yang berputar, penanda section yang bisa langsung dituju, dan dukungan geser di layar sentuh.',
    },
    link: { href: 'https://getartcraft.com/apps/figcraft', label: 'FigCraft' },
  },
  {
    k: { en: 'Show, do not screenshot', id: 'Bisa dicoba, bukan cuma screenshot' },
    v: {
      en: 'Client code stays with clients. So each case study rebuilds its hardest part as a small working demo with made-up data, and you get to break it yourself.',
      id: 'Kode klien tidak bisa saya bagikan. Karena itu, setiap studi kasus membangun ulang bagian tersulitnya dalam bentuk demo kecil dengan data contoh, supaya kamu bisa mencobanya sendiri, bahkan mencoba merusaknya.',
    },
  },
  {
    k: { en: 'Smooth on wheel, native on touch', id: 'Mulus di mouse, apa adanya di layar sentuh' },
    v: {
      en: 'Lenis eases mouse wheels and trackpads. Phones keep their own momentum scrolling, because nothing written in JavaScript feels better than that.',
      id: 'Lenis membuat scroll dengan mouse dan trackpad terasa lebih halus. Di HP, scroll tetap memakai momentum bawaannya, karena sejauh ini belum ada scroll buatan JavaScript yang terasa lebih enak dari itu.',
    },
  },
  {
    k: { en: 'One accent colour', id: 'Satu warna aksen' },
    v: {
      en: 'Vermilion only appears where something is measured, live, or waiting for a tap. If everything is orange, nothing is.',
      id: 'Warna vermilion hanya muncul di bagian yang sedang diukur, sedang berjalan secara live, atau menunggu untuk diketuk. Kalau semuanya oranye, justru tidak ada yang menonjol.',
    },
  },
  {
    k: { en: 'Motion is optional', id: 'Animasi boleh dimatikan' },
    v: {
      en: 'With reduced motion turned on in your system, smoothing and intros switch off and the page simply sits still.',
      id: 'Kalau fitur reduce motion di perangkatmu aktif, efek scroll halus dan animasi pembuka akan dimatikan, sehingga halaman tampil diam saja.',
    },
  },
]

const STACK: { k: T; v: T }[] = [
  { k: { en: 'Framework', id: 'Framework' }, v: 'React 18 · TypeScript · Vite' },
  { k: { en: 'Motion', id: 'Animasi' }, v: 'GSAP · ScrollTrigger · Lenis' },
  { k: { en: 'Fonts', id: 'Font' }, v: { en: 'Self-hosted through Fontsource', id: 'Di-host sendiri melalui Fontsource' } },
  {
    k: { en: 'Illustrations', id: 'Ilustrasi' },
    v: { en: 'Plants and invitation ornaments written as SVG by hand', id: 'Tanaman dan ornamen undangan digambar manual dengan SVG' },
  },
  { k: { en: 'Sound', id: 'Suara' }, v: { en: 'Lab music box loop synthesised in Python', id: 'Musik music box di Lab dibuat sendiri dengan Python' } },
  { k: { en: 'Photos', id: 'Foto' }, v: { en: 'Unsplash placeholders, in the lab only', id: 'Foto placeholder dari Unsplash, hanya di Lab' } },
  { k: { en: 'Link previews', id: 'Preview link' }, v: { en: 'Rendered from HTML with Playwright', id: 'Dirender dari HTML dengan Playwright' } },
  { k: { en: 'Tracking', id: 'Pelacakan' }, v: { en: 'None. No cookies, no analytics.', id: 'Tidak ada. Tanpa cookie, tanpa analytics.' } },
]

function TypeSpecimen() {
  const t = useT()
  const [w, setW] = useState(420)
  return (
    <div className="type-list">
      {FONTS.map((f) => (
        <article key={f.name} className="type-card">
          <header>
            <b>{f.name}</b>
            <span className="mono small">{t(f.by)}</span>
          </header>
          <p
            className="type-sample"
            style={{
              fontFamily: f.family,
              fontStyle: f.italic ? 'italic' : undefined,
              fontVariationSettings: f.variable ? `"wght" ${w}` : undefined,
            }}
          >
            {t(f.sample)}
          </p>
          <span className="mono small type-role">{t(f.role)}</span>
        </article>
      ))}
      <label className="type-weight">
        <span className="label">{t({ en: 'Weight', id: 'Ketebalan' })}</span>
        <input type="range" min={100} max={900} step={10} value={w} onChange={(e) => setW(Number(e.target.value))} />
        <span className="mono">{w}</span>
      </label>
    </div>
  )
}

function Swatches() {
  const t = useT()
  const [copied, setCopied] = useState<string | null>(null)
  return (
    <div className="swatches">
      {COLOURS.map((c) => (
        <button
          key={c.hex}
          type="button"
          className={`swatch${c.dark ? ' is-dark' : ''}`}
          style={{ background: c.hex }}
          onClick={() => {
            navigator.clipboard?.writeText(c.hex)
            setCopied(c.hex)
            window.setTimeout(() => setCopied((x) => (x === c.hex ? null : x)), 1400)
          }}
        >
          <b>{t(c.name)}</b>
          <span className="mono">{copied === c.hex ? t({ en: 'Copied', id: 'Tersalin' }) : c.hex}</span>
          <small>{t(c.use)}</small>
        </button>
      ))}
    </div>
  )
}

function ColophonContent() {
  const root = useRef<HTMLDivElement>(null)
  const t = useT()

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.from('.col-big .line > span', { yPercent: 105, duration: 1.1, stagger: 0.08, ease: 'expo.out', delay: 0.1 })
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <section id="top" className="col-hero">
        <h1 className="col-big">
          <span className="line">
            <span>Colophon</span>
          </span>
          <span className="line">
            <span className="serif">{t({ en: '& uses', id: '& perkakas' })}</span>
          </span>
        </h1>
        <p className="now-lede">
          {t({
            en: 'How this site is made, what it is made with, and the reasons behind the odd parts.',
            id: 'Cerita di balik situs ini: cara membuatnya, apa saja yang dipakai, dan alasan di balik bagian-bagian yang mungkin terasa agak beda.',
          })}
        </p>
      </section>

      <section id="type" className="section">
        <SectionHead index="01" label={t({ en: 'Type', id: 'Huruf' })} note={t({ en: 'Three families', id: 'Tiga keluarga huruf' })} />
        <TypeSpecimen />
      </section>

      <section id="colour" className="section">
        <SectionHead index="02" label={t({ en: 'Colour', id: 'Warna' })} note={t({ en: 'Tap to copy', id: 'Ketuk untuk menyalin' })} />
        <Swatches />
      </section>

      <section id="decisions" className="section">
        <SectionHead index="03" label={t({ en: 'Decisions', id: 'Keputusan' })} note={t({ en: 'And why', id: 'Beserta alasannya' })} />
        <ol className="col-list">
          {DECISIONS.map((d, i) => (
            <li key={i}>
              <span className="mono now-i">{String(i + 1).padStart(2, '0')}</span>
              <b>{t(d.k)}</b>
              <p>
                {t(d.v)}{' '}
                {d.link && (
                  <a href={d.link.href} target="_blank" rel="noreferrer">
                    {d.link.label} ↗
                  </a>
                )}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section id="stack" className="section">
        <SectionHead index="04" label="Stack" note={t({ en: 'Made with', id: 'Dibuat dengan' })} />
        <dl className="case-points col-stack">
          {STACK.map((s, i) => (
            <div key={i}>
              <dt className="mono">{t(s.k)}</dt>
              <dd>{t(s.v)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {hasUses && (
        <section id="uses" className="section">
          <SectionHead index="05" label="Uses" note={t({ en: 'Day to day', id: 'Sehari-hari' })} />
          <div className="tk-sheet">
            {uses
              .filter((g) => g.items.length)
              .map((g, gi) => (
                <div key={gi} className="tk-group">
                  <div className="tk-group-head">
                    <span className="mono">{String.fromCharCode(65 + gi)}</span>
                    <b>{t(g.group)}</b>
                  </div>
                  <ul>
                    {g.items.map((it, i) => (
                      <li key={i}>
                        <span className="mono">{t(it.k)}</span>
                        {t(it.v)}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </section>
      )}

      <section className="section col-end">
        <Footer />
      </section>
    </div>
  )
}

export function ColophonPage() {
  return (
    <Shell page="colophon" sections={SECTIONS}>
      <ColophonContent />
    </Shell>
  )
}

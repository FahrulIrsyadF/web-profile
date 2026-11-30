import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { reducedMotion } from './lib/scroll'
import { useT } from './lib/i18n'
import { now } from './data/profile'
import { Shell } from './Shell'
import { useLocalTime } from './components/Nav'
import { SectionHead } from './components/SectionHead'
import { Footer } from './components/Contact'

const SECTIONS = [
  { id: 'top', label: { en: 'Now', id: 'Kini' } },
  { id: 'list', label: { en: 'List', id: 'Daftar' } },
  { id: 'note', label: { en: 'Note', id: 'Catatan' } },
]

function NowContent() {
  const root = useRef<HTMLDivElement>(null)
  const time = useLocalTime()
  const t = useT()
  const items = now.items.filter((i) => t(i.v))
  const word = t({ en: 'Now', id: 'Kini' })

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.from('.now-big .hero-char > span', { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.05, delay: 0.1 })
      gsap.utils.toArray<HTMLElement>('.now-row').forEach((r) =>
        gsap.from(r, { y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: r, start: 'top 88%' } }),
      )
    },
    { scope: root },
  )

  return (
    <div ref={root}>
      <section id="top" className="now-hero">
        <div className="hero-meta">
          <span className="mono">
            {t({ en: 'Updated', id: 'Diperbarui' })} {t(now.updated)}
          </span>
          <span className="mono">
            {now.place} {time}
          </span>
        </div>
        <h1 className="now-big" aria-label={word}>
          {word.split('').map((c, i) => (
            <span key={i} className="hero-char" aria-hidden>
              <span>{c}</span>
            </span>
          ))}
          <span className="now-dot" aria-hidden />
        </h1>
        <p className="now-lede">
          {t({
            en: 'What I am spending my hours on at the moment. Less polished than the rest of the site, and updated whenever something changes.',
            id: 'Hal-hal yang sedang menyita waktu saya akhir-akhir ini. Sedikit lebih santai dibanding bagian lain situs ini, dan akan saya perbarui setiap kali ada yang berubah.',
          })}
        </p>
      </section>

      <section id="list" className="section now-list">
        <SectionHead
          index="01"
          label={t({ en: 'Right now', id: 'Saat ini' })}
          note={t({ en: `${items.length} entries`, id: `${items.length} entri` })}
        />
        <ol>
          {items.map((it, i) => (
            <li key={i} className="now-row">
              <span className="mono now-i">{String(i + 1).padStart(2, '0')}</span>
              <span className="now-k">{t(it.k)}</span>
              <p className="now-v">{t(it.v)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="note" className="section now-note">
        <SectionHead index="02" label={t({ en: 'About this page', id: 'Tentang halaman ini' })} />
        <p>
          {t({ en: 'A', id: 'Halaman' })}{' '}
          <a href="https://nownownow.com/about" target="_blank" rel="noreferrer">
            {t({ en: 'now page', id: 'now' })}
          </a>{' '}
          {t({
            en: 'is a small habit from the personal web: one place that answers “what are you up to these days?” without a feed.',
            id: 'adalah kebiasaan kecil dari dunia web personal: satu halaman yang menjawab pertanyaan “lagi sibuk apa sekarang?” tanpa perlu feed.',
          })}
        </p>
        <Footer />
      </section>
    </div>
  )
}

export function NowPage() {
  return (
    <Shell page="now" sections={SECTIONS}>
      <NowContent />
    </Shell>
  )
}

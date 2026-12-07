import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { person } from '../data/profile'
import { reducedMotion, scrollToId } from '../lib/scroll'
import { useT } from '../lib/i18n'
import { SectionHead } from './SectionHead'
import { useLocalTime } from './Nav'

/** Footer shared by every page. */
export function Footer({ home = false }: { home?: boolean }) {
  const t = useT()
  return (
    <footer className="foot">
      <span>© 2026 {person.full}</span>
      <a className="foot-link hide-sm" href="/colophon/">
        {t({ en: 'How this site is made', id: 'Di balik pembuatan situs ini' })}
      </a>
      {home ? (
        <button type="button" className="foot-top" onClick={() => scrollToId('top')}>
          {t({ en: 'Back to 000', id: 'Kembali ke 000' })}
        </button>
      ) : (
        <a className="foot-top" href="/">
          {t({ en: 'Back to the main site', id: 'Kembali ke halaman utama' })}
        </a>
      )}
    </footer>
  )
}

export function Contact() {
  const root = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)
  const time = useLocalTime()
  const t = useT()

  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.from('.contact-big .line > span', {
        yPercent: 105,
        duration: 1.1,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.contact-big', start: 'top 85%' },
      })
    },
    { scope: root },
  )

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${person.email}`
    }
  }

  return (
    <section id="contact" className="section contact" ref={root}>
      <SectionHead
        index="08"
        label={t({ en: 'Contact', id: 'Kontak' })}
        note={t({ en: 'Usually replies within a day', id: 'Biasanya saya balas di hari yang sama' })}
      />
      <h3 className="contact-big">
        <span className="line">
          <span>{t({ en: 'Got a form nobody', id: 'Punya form yang' })}</span>
        </span>
        <span className="line">
          <span>
            <span className="serif">{t({ en: 'wants', id: 'bikin malas' })}</span> {t({ en: 'to fill in?', id: 'diisi?' })}
          </span>
        </span>
        <span className="line contact-or">
          <span>
            {t({ en: 'Or a', id: 'Atau ada' })} <span className="serif">{t({ en: 'website design', id: 'desain website' })}</span>{' '}
            {t({ en: 'you want brought to life?', id: 'yang ingin kamu wujudkan?' })}
          </span>
        </span>
      </h3>

      <div className="contact-mail">
        <a href={`mailto:${person.email}`} className="mail-link">
          {person.email}
        </a>
        <button type="button" className="btn-line" onClick={copy} aria-live="polite">
          {copied ? t({ en: 'Copied', id: 'Tersalin' }) : t({ en: 'Copy address', id: 'Salin email' })}
        </button>
      </div>

      <div className="contact-grid">
        <div>
          <span className="label">{t({ en: 'Elsewhere', id: 'Ada juga di' })}</span>
          <a href={person.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden>↗</span>
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden>↗</span>
          </a>
        </div>
        <div>
          <span className="label">{t({ en: 'Based in', id: 'Domisili' })}</span>
          <span>{person.city}</span>
          <span className="mono">{time} WIB · UTC+7</span>
        </div>
      </div>

      <Footer home />
    </section>
  )
}

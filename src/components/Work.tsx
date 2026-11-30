import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { cases } from '../data/profile'
import { reducedMotion } from '../lib/scroll'
import { SectionHead } from './SectionHead'
import { BillingDemo } from './demos/BillingDemo'
import { TicketDemo } from './demos/TicketDemo'
import { CartDemo } from './demos/CartDemo'
import { DoctorDemo } from './demos/DoctorDemo'
import { useT } from '../lib/i18n'

const DEMOS: Record<string, () => JSX.Element> = {
  simrs: BillingDemo,
  'rizani-web': DoctorDemo,
  ticketing: TicketDemo,
  isitaman: CartDemo,
}

export function Work() {
  const root = useRef<HTMLElement>(null)
  const t = useT()

  useGSAP(
    () => {
      // The page goes dark for the work section.
      ScrollTrigger.create({
        // Stays dark through the Lab: work by day, lab after hours.
        trigger: root.current,
        start: 'top 55%',
        endTrigger: document.getElementById('lab'), // element, not selector: useGSAP scopes selectors to this section
        end: 'bottom 45%',
        onToggle: (self) => (document.documentElement.dataset.theme = self.isActive ? 'ink' : 'paper'),
      })
      if (reducedMotion) return
      gsap.utils.toArray<HTMLElement>('.case').forEach((c) => {
        gsap.from(c.querySelector('.spec'), {
          clipPath: 'inset(12% 8% 12% 8% round 14px)',
          y: 60,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: c, start: 'top 75%' },
        })
        gsap.from(c.querySelectorAll('.case-info > *'), {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: { trigger: c, start: 'top 75%' },
        })
      })
      gsap.from('.work-title .line > span', {
        yPercent: 105,
        duration: 1.1,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.work-title', start: 'top 80%' },
      })
    },
    { scope: root },
  )

  return (
    <section id="work" className="section work" ref={root}>
      <SectionHead index="02" label={t({ en: 'Work', id: 'Karya' })} note={t({ en: 'Four systems, four specimens', id: 'Empat sistem, empat contoh' })} />
      <h3 className="work-title">
        <span className="line">
          <span>{t({ en: 'Selected work,', id: 'Karya pilihan,' })}</span>
        </span>
        <span className="line">
          <span>
            <span className="serif">{t({ en: 'rebuilt small', id: 'versi mini' })}</span>{' '}
            {t({ en: 'so you can poke it.', id: 'yang bisa kamu coba.' })}
          </span>
        </span>
      </h3>
      <p className="work-intro">
        {t({
          en: 'Client code stays with clients, so each case below comes with a working miniature of the hard part. The data is made up. The behaviour is the same.',
          id: 'Kode milik klien tetap menjadi milik klien, jadi setiap studi kasus di bawah ini dilengkapi versi mini dari bagian tersulitnya yang bisa langsung dicoba. Datanya hanya contoh, tapi cara kerjanya sama.',
        })}
      </p>

      {cases.map((c) => {
        const Demo = DEMOS[c.id]
        return (
          <article className="case" key={c.id} id={`case-${c.id}`}>
            <div className="case-info">
              <span className="case-index mono">{c.index}</span>
              <span className="case-client mono">{t(c.client)}</span>
              <h4 className="case-title">{t(c.title)}</h4>
              <span className="case-meta mono">
                {t(c.role)} · {t(c.period)}
              </span>
              <p className="case-problem">{t(c.problem)}</p>
              <dl className="case-points">
                {c.points.map((p) => (
                  <div key={t(p.k)}>
                    <dt className="mono">{t(p.k)}</dt>
                    <dd>{t(p.v)}</dd>
                  </div>
                ))}
              </dl>
              {c.link && (
                <a className="case-link" href={c.link.href} target="_blank" rel="noreferrer">
                  {t({ en: 'Visit', id: 'Kunjungi' })} {c.link.label} <span aria-hidden>↗</span>
                </a>
              )}
              <div className="tags">
                {c.stack.map((s) => (
                  <span key={t(s)} className="tag mono">
                    {t(s)}
                  </span>
                ))}
              </div>
            </div>
            <div className="spec">
              <div className="spec-bar mono">
                <span>
                  {t({ en: 'Specimen', id: 'Contoh' })} {c.index}
                </span>
                <span className="spec-live">
                  <i /> {t({ en: 'Interactive', id: 'Interaktif' })}
                </span>
                <span className="hide-sm">{t({ en: 'Fictional data', id: 'Data fiktif' })}</span>
              </div>
              <Demo />
            </div>
          </article>
        )
      })}
    </section>
  )
}

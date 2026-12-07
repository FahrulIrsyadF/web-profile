import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { roles } from '../data/profile'
import { SectionHead } from './SectionHead'
import { useLang, useT } from '../lib/i18n'

const FROM = 2020
const TO = 2027
const NOW = 2026 + 10 / 12
const MONTHS = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
}

export function Path() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const readout = useRef<HTMLSpanElement>(null)
  const { lang } = useLang()
  const t = useT()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        const el = track.current!
        const dist = () => el.scrollWidth - window.innerWidth
        const yrs = el.querySelectorAll<HTMLElement>('.yr')
        const yearPx = () => yrs[1].offsetLeft - yrs[0].offsetLeft || 400
        // Needle readout and highlighted role, from the track's current offset.
        const paint = () => {
          const x = -Number(gsap.getProperty(el, 'x'))
          // The track is padded by half a viewport, so the centre line reads x directly.
          const year = FROM + x / yearPx()
          const y = Math.floor(year)
          const m = Math.min(11, Math.max(0, Math.floor((year - y) * 12)))
          if (readout.current) readout.current.textContent = year >= NOW ? t({ en: 'Now', id: 'Kini' }) : `${MONTHS[lang][m]} ${y}`
          el.querySelectorAll<HTMLElement>('.role').forEach((r) => {
            const s = Number(r.dataset.s)
            const e = Number(r.dataset.e)
            r.classList.toggle('is-now', year >= s - 0.05 && year <= e + 0.05)
          })
        }
        gsap.to(el, {
          x: () => -dist(),
          ease: 'none',
          onUpdate: paint,
          scrollTrigger: {
            trigger: '.path-pin',
            start: 'top top',
            end: () => '+=' + dist(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            // A refresh (resize, language switch) jumps the tween without firing onUpdate.
            onRefresh: paint,
          },
        })
        paint()
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  const years = Array.from({ length: TO - FROM + 1 }, (_, i) => FROM + i)

  return (
    <section id="path" className="section path" ref={root}>
      <SectionHead index="04" label={t({ en: 'Path', id: 'Jejak' })} note={t({ en: '2020 to now, to scale', id: '2020 sampai sekarang, sesuai skala' })} />
      <div className="path-pin">
        <p className="path-lede">
          {t({ en: 'Five teams, four cities,', id: 'Lima tim, empat kota,' })} <span className="serif">{t({ en: 'one', id: 'satu' })}</span>{' '}
          {t({ en: 'habit: leaving every screen, forms included, better than I found it.', id: 'kebiasaan: setiap tampilan yang saya pegang, termasuk form-nya, harus lebih rapi daripada sebelumnya.' })}
        </p>
        {/* Takes whatever height the lede leaves, so short screens never stack cards on the lede. */}
        <div className="path-stage">
          <div className="path-needle hide-sm" aria-hidden>
            <span className="mono" ref={readout}>
              Jan 2020
            </span>
          </div>
          <div className="path-track" ref={track}>
            <div className="path-scale" aria-hidden>
              {years.map((y) => (
                <div key={y} className="yr" style={{ left: `calc(${y - FROM} * var(--yw))` }}>
                  <span className="yr-label mono">{y}</span>
                  {y < TO &&
                    Array.from({ length: 11 }, (_, m) => (
                      <i key={m} className={m === 5 ? 'half' : ''} style={{ left: `calc(${(m + 1) / 12} * var(--yw))` }} />
                    ))}
                </div>
              ))}
            </div>
            <ol className="roles">
              {roles.map((r, i) => (
                <li
                  key={r.org}
                  className={`role lane-${i % 2}`}
                  data-s={r.start}
                  data-e={r.end}
                  style={{ '--s': r.start - FROM, '--d': r.end - r.start } as React.CSSProperties}
                >
                  <span className="role-bar" aria-hidden />
                  <div className="role-card">
                    <span className="mono small">{t(r.label)}</span>
                    <b>{r.org}</b>
                    <span>
                      {t(r.title)}, {r.place}
                    </span>
                    <p>{t(r.note)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

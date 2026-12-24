import { useRef, useState, type KeyboardEvent } from 'react'
import { labApps, type LabApp } from '../data/profile'
import { useT } from '../lib/i18n'

const src = (shot: string) => `/lab-shots/apps/${shot}.jpg`

/** One app: a list of features as tabs, and a phone showing the screen of the chosen one. */
function AppShow({ app }: { app: LabApp }) {
  const t = useT()
  const [at, setAt] = useState(0)
  // Screens load when first pointed at, and stay mounted so going back is instant.
  const [seen, setSeen] = useState<number[]>([0])
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const load = (i: number) => setSeen((s) => (s.includes(i) ? s : [...s, i]))
  const show = (i: number) => {
    load(i)
    setAt(i)
  }
  const onKey = (e: KeyboardEvent) => {
    const n = app.features.length
    const next = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: n - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const i = (next + n) % n
    show(i)
    tabs.current[i]?.focus()
  }

  return (
    <article className="app">
      <div className="app-head">
        <h4 className="site-title">{app.title}</h4>
        <p className="site-kicker serif">{t(app.kicker)}</p>
        <p className="site-desc">{t(app.desc)}</p>
      </div>
      <div className="app-tabs" role="tablist" aria-label={t({ en: `${app.title} features`, id: `Fitur ${app.title}` })} onKeyDown={onKey}>
        {app.features.map((f, i) => (
          <button
            key={f.shot}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`tab-${f.shot}`}
            aria-selected={i === at}
            aria-controls={`panel-${app.id}`}
            tabIndex={i === at ? 0 : -1}
            onPointerEnter={() => load(i)}
            onClick={() => show(i)}
          >
            <span className="mono small">{String(i + 1).padStart(2, '0')}</span>
            {t(f.k)}
          </button>
        ))}
      </div>
      <div className="app-panel" role="tabpanel" id={`panel-${app.id}`} aria-labelledby={`tab-${app.features[at].shot}`}>
        <div className="app-stage">
          <span className="phone-frame">
            {app.features.map(
              (f, i) =>
                seen.includes(i) && (
                  <img
                    key={f.shot}
                    src={src(f.shot)}
                    className={i === at ? 'is-on' : ''}
                    alt={i === at ? t({ en: `${app.title}: ${t(f.k)}, with made-up data`, id: `${app.title}: ${t(f.k)}, dengan data fiktif` }) : ''}
                    loading="lazy"
                    width={390}
                    height={844}
                  />
                ),
            )}
          </span>
        </div>
        {/* All notes share one cell, so the height never jumps between features. */}
        <div className="app-notes">
          {app.features.map((f, i) => (
            <p key={f.shot} className={i === at ? 'is-on' : ''} aria-hidden={i !== at}>
              {t(f.v)}
            </p>
          ))}
        </div>
      </div>
      <div className="app-foot">
        <p>{t(app.also)}</p>
        <span className="mono small site-tech">{app.tech}</span>
      </div>
    </article>
  )
}

export function LabApps() {
  const t = useT()
  return (
    <div className="lab-more lab-apps">
      <p className="label">
        {t({ en: 'Apps I built for myself', id: 'Aplikasi yang saya buat untuk diri sendiri' })}
        <span>{t({ en: 'Private apps, fictional data', id: 'Aplikasi pribadi, data fiktif' })}</span>
      </p>
      {labApps.map((a) => (
        <AppShow key={a.id} app={a} />
      ))}
    </div>
  )
}

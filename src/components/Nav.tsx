import { useEffect, useState } from 'react'
import { person } from '../data/profile'
import { scrollToId } from '../lib/scroll'
import { useLang, useT, type Lang } from '../lib/i18n'
import type { PageId } from '../Shell'
import { isMac, openPalette } from './Palette'
import { toggleTheme, useTheme } from '../lib/theme'

export function useLocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: person.tz }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = window.setInterval(() => setT(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return t
}

export function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang" role="group" aria-label="Language / Bahasa">
      {(['en', 'id'] as Lang[]).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} className={lang === l ? 'is-on' : ''} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

/** Light / dark. The new theme spreads out from the button. */
export function ThemeToggle() {
  const theme = useTheme()
  const t = useT()
  const dark = theme === 'ink'
  const label = dark ? t({ en: 'Switch to light mode', id: 'Ganti ke mode terang' }) : t({ en: 'Switch to dark mode', id: 'Ganti ke mode gelap' })
  return (
    <button
      type="button"
      className="theme-btn"
      aria-label={label}
      title={label}
      aria-pressed={dark}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
      }}
    >
      <span className="theme-disc" aria-hidden />
    </button>
  )
}

/** On the home page links scroll in place; on other pages they navigate home first. */
export function Nav({ page = 'home' }: { page?: PageId }) {
  const time = useLocalTime()
  const t = useT()
  const home = page === 'home'
  const jump = (id: string) => (e: React.MouseEvent) => {
    if (!home) return
    e.preventDefault()
    scrollToId(id)
  }
  return (
    <header className="nav">
      <a href={home ? '#top' : '/'} className="nav-mark" onClick={jump('top')}>
        <span className="nav-glyph" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className={`nav-name${home ? '' : ' is-on'}`}>
          <span>Fahrul Irsyad</span>
          <span>Frontend Developer</span>
        </span>
      </a>
      <div className="nav-meta">
        <span className="nav-time mono">{time} WIB</span>
        <nav className="nav-links" aria-label={t({ en: 'Pages', id: 'Halaman' })}>
          <a href={home ? '#lab' : '/#lab'} onClick={jump('lab')}>
            Lab
          </a>
          <a href="/now/" aria-current={page === 'now' ? 'page' : undefined}>
            {t({ en: 'Now', id: 'Kini' })}
          </a>
        </nav>
        <button
          type="button"
          className="nav-k mono"
          onClick={openPalette}
          aria-label={t({ en: 'Open the site index', id: 'Buka indeks situs' })}
          title={t({ en: 'Site index', id: 'Indeks situs' })}
        >
          <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
          <kbd>K</kbd>
        </button>
        <ThemeToggle />
        <LangToggle />
        <a href={home ? '#contact' : '/#contact'} className="nav-cta" onClick={jump('contact')}>
          {t({ en: 'Contact', id: 'Kontak' })}
        </a>
      </div>
    </header>
  )
}

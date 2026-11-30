import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { cases, person, sections } from '../data/profile'
import { getLenis, scrollState, scrollToId } from '../lib/scroll'
import { pick, useLang, useT, type T } from '../lib/i18n'
import { getTheme, toggleTheme } from '../lib/theme'
import type { PageId } from '../Shell'

/** Open the palette from anywhere (the nav button, the 404 page). */
export const openPalette = () => window.dispatchEvent(new Event('palette:open'))

export const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)

type Group = 'go' | 'case' | 'page' | 'do'
type Item = {
  key: string
  group: Group
  label: T
  /** extra words to match on, either language */
  words?: string
  hint?: string
  run: () => void
}

const GROUPS: Record<Group, T> = {
  go: { en: 'Sections', id: 'Bagian' },
  case: { en: 'Work', id: 'Karya' },
  page: { en: 'Pages', id: 'Halaman' },
  do: { en: 'Actions', id: 'Aksi' },
}

/** Where a home section sits on the ruler, as the ruler would print it. */
function rulerAt(id: string) {
  const el = document.getElementById(id)
  if (!el) return undefined
  const y = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY
  return String(Math.round(Math.min(1, y / Math.max(1, scrollState.max)) * 100)).padStart(3, '0')
}

/**
 * Ctrl/⌘ + K: jump to any section, case study or page, copy the email, switch language or theme.
 * Each section shows its position on the ruler, so the index and the scrollbar read the same.
 */
export function Palette({ page }: { page: PageId }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const { lang, setLang } = useLang()
  const t = useT()
  const home = page === 'home'

  const close = useCallback(() => {
    setOpen(false)
    document.documentElement.classList.remove('pal-open')
    getLenis()?.start()
    returnTo.current?.focus?.({ preventScroll: true })
  }, [])

  const show = useCallback(() => {
    returnTo.current = document.activeElement as HTMLElement | null
    setQ('')
    setActive(0)
    setCopied(false)
    setOpen(true)
    document.documentElement.classList.add('pal-open')
    getLenis()?.stop()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) close()
        else show()
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('palette:open', show)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('palette:open', show)
    }
  }, [open, show, close])

  useEffect(() => {
    if (open) input.current?.focus()
  }, [open])

  const items = useMemo<Item[]>(() => {
    if (!open) return []
    const go = (id: string) => () => {
      if (home && document.getElementById(id)) {
        close()
        requestAnimationFrame(() => scrollToId(id))
      } else window.location.href = id === 'top' ? '/' : `/#${id}`
    }
    const nav = (href: string) => () => {
      window.location.href = href
    }
    const tab = (href: string) => () => {
      close()
      window.open(href, '_blank', 'noopener')
    }
    return [
      ...sections.map<Item>((s) => ({
        key: `go-${s.id}`,
        group: 'go',
        label: s.label,
        hint: home ? rulerAt(s.id) : `/#${s.id}`,
        run: go(s.id),
      })),
      ...cases.map<Item>((c) => ({
        key: `case-${c.id}`,
        group: 'case',
        label: c.title,
        words: `${pick(c.client, 'en')} ${pick(c.client, 'id')} ${c.stack.map((s) => pick(s, 'en')).join(' ')}`,
        hint: c.index,
        run: go(`case-${c.id}`),
      })),
      { key: 'p-home', group: 'page', label: { en: 'Home', id: 'Beranda' }, words: 'index main', hint: '/', run: nav('/') },
      { key: 'p-now', group: 'page', label: { en: 'Now', id: 'Kini' }, words: 'now kini current', hint: '/now/', run: nav('/now/') },
      {
        key: 'p-colophon',
        group: 'page',
        label: { en: 'Colophon: how this site is made', id: 'Colophon: di balik pembuatan situs ini' },
        words: 'uses stack fonts',
        hint: '/colophon/',
        run: nav('/colophon/'),
      },
      {
        key: 'p-lab',
        group: 'page',
        label: { en: 'Lab: the animated invitation', id: 'Lab: undangan beranimasi' },
        words: 'wedding undangan pernikahan demo',
        hint: '/lab/',
        run: nav('/lab/'),
      },
      {
        key: 'do-copy',
        group: 'do',
        label: copied ? { en: 'Copied to clipboard', id: 'Tersalin' } : { en: 'Copy email address', id: 'Salin alamat email' },
        words: `email mail surel ${person.email}`,
        hint: person.email,
        run: () => {
          navigator.clipboard
            ?.writeText(person.email)
            .then(() => {
              setCopied(true)
              window.setTimeout(close, 700)
            })
            .catch(() => (window.location.href = `mailto:${person.email}`))
        },
      },
      {
        key: 'do-mail',
        group: 'do',
        label: { en: 'Write me an email', id: 'Kirim email' },
        words: 'contact kontak mailto',
        hint: 'mailto',
        run: () => {
          close()
          window.location.href = `mailto:${person.email}`
        },
      },
      {
        key: 'do-lang',
        group: 'do',
        label: lang === 'en' ? 'Baca dalam Bahasa Indonesia' : 'Read in English',
        words: 'language bahasa english indonesia en id',
        hint: lang === 'en' ? 'ID' : 'EN',
        run: () => {
          close()
          requestAnimationFrame(() => setLang(lang === 'en' ? 'id' : 'en'))
        },
      },
      {
        key: 'do-theme',
        group: 'do',
        label:
          getTheme() === 'ink'
            ? { en: 'Switch to light mode', id: 'Ganti ke mode terang' }
            : { en: 'Switch to dark mode', id: 'Ganti ke mode gelap' },
        words: 'theme tema dark light gelap terang mode night malam',
        hint: getTheme() === 'ink' ? '○' : '●',
        run: () => {
          close()
          requestAnimationFrame(() => toggleTheme({ x: innerWidth / 2, y: innerHeight / 2 }))
        },
      },
      { key: 'do-gh', group: 'do', label: 'GitHub', words: 'code repo', hint: '↗', run: tab(person.github) },
      { key: 'do-in', group: 'do', label: 'LinkedIn', words: 'profile cv', hint: '↗', run: tab(person.linkedin) },
    ]
  }, [open, home, close, copied, lang, setLang])

  const shown = useMemo(() => {
    const tokens = q.toLowerCase().trim().split(/\s+/).filter(Boolean)
    if (!tokens.length) return items
    return items.filter((it) => {
      const hay = `${pick(it.label, 'en')} ${pick(it.label, 'id')} ${it.words ?? ''} ${it.hint ?? ''} ${pick(GROUPS[it.group], 'en')} ${pick(GROUPS[it.group], 'id')}`.toLowerCase()
      return tokens.every((tk) => hay.includes(tk))
    })
  }, [items, q])

  useEffect(() => {
    setActive((a) => Math.min(a, Math.max(0, shown.length - 1)))
  }, [shown.length])

  useEffect(() => {
    list.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [active])

  if (!open) return null

  const run = (it: Item | undefined) => it?.run()

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = shown.length
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => (n ? (a + 1) % n : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => (n ? (a - 1 + n) % n : 0))
    } else if (e.key === 'Home' && !q) {
      e.preventDefault()
      setActive(0)
    } else if (e.key === 'End' && !q) {
      e.preventDefault()
      setActive(n - 1)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(shown[active])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key === 'Tab') {
      // Focus stays in the field; the list is driven by arrows.
      e.preventDefault()
    }
  }

  let last: Group | null = null
  return (
    <div className="pal" data-lenis-prevent onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="pal-box" role="dialog" aria-modal="true" aria-label={t({ en: 'Site index', id: 'Indeks situs' })}>
        <div className="pal-rule" aria-hidden />
        <div className="pal-head">
          <span className="mono">{t({ en: 'Index', id: 'Indeks' })}</span>
          <input
            ref={input}
            className="pal-input"
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive(0)
            }}
            onKeyDown={onKeyDown}
            placeholder={t({ en: 'Type a section, page or action', id: 'Ketik bagian, halaman, atau aksi' })}
            role="combobox"
            aria-expanded="true"
            aria-controls="pal-list"
            aria-activedescendant={shown[active] ? `pal-${shown[active].key}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="pal-esc mono">esc</kbd>
        </div>
        <ul className="pal-list" id="pal-list" role="listbox" ref={list}>
          {shown.map((it, i) => {
            const head = it.group !== last
            last = it.group
            return (
              <li key={it.key} role="presentation">
                {head && (
                  <span className="pal-group mono" aria-hidden>
                    {t(GROUPS[it.group])}
                  </span>
                )}
                <div
                  id={`pal-${it.key}`}
                  role="option"
                  aria-selected={i === active}
                  data-i={i}
                  className={`pal-item${i === active ? ' is-on' : ''}${it.key === 'do-copy' && copied ? ' is-done' : ''}`}
                  onMouseMove={() => i !== active && setActive(i)}
                  onClick={() => run(it)}
                >
                  <span className="pal-label">{t(it.label)}</span>
                  {it.hint && <span className="pal-hint mono">{it.hint}</span>}
                </div>
              </li>
            )
          })}
          {!shown.length && (
            <li className="pal-empty">
              {t({ en: `Nothing on the scale for “${q}”.`, id: `Tidak ada yang cocok dengan “${q}”.` })}
            </li>
          )}
        </ul>
        <div className="pal-foot mono" aria-hidden>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> {t({ en: 'move', id: 'pilih' })}
          </span>
          <span>
            <kbd>↵</kbd> {t({ en: 'open', id: 'buka' })}
          </span>
          <span className="pal-foot-k">
            <kbd>{isMac ? '⌘' : 'Ctrl'}</kbd>
            <kbd>K</kbd> {t({ en: 'toggle', id: 'buka / tutup' })}
          </span>
        </div>
      </div>
    </div>
  )
}

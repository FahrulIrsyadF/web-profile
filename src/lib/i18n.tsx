import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { readStore, writeStore } from './storage'

export type Lang = 'en' | 'id'
/** A piece of copy: plain string when it reads the same in both languages. */
export type T = string | { en: string; id: string }

const KEY = 'lang'

function initialLang(): Lang {
  const q = new URLSearchParams(window.location.search).get('lang')
  if (q === 'en' || q === 'id') return q
  const saved = readStore(KEY)
  if (saved === 'en' || saved === 'id') return saved
  return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en'
}

/** Runs right before the copy swaps, while the old layout is still on screen. */
const before = new Set<() => void>()
export function onBeforeLangChange(fn: () => void) {
  before.add(fn)
  return () => {
    before.delete(fn)
  }
}

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const setLang = useCallback((l: Lang) => {
    if (l === document.documentElement.lang) return
    before.forEach((fn) => fn())
    writeStore(KEY, l)
    // Keep ?lang in the URL in sync so a shared link opens in the language being read.
    const url = new URL(window.location.href)
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', l)
      history.replaceState(null, '', url)
    }
    set(l)
  }, [])
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)

export const pick = (v: T, lang: Lang) => (typeof v === 'string' ? v : v[lang])

/** `const t = useT()` then `t({ en, id })` or `t(data.field)`. */
export function useT() {
  const { lang } = useLang()
  return useCallback((v: T) => pick(v, lang), [lang])
}

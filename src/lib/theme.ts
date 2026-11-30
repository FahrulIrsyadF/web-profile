import { useSyncExternalStore } from 'react'
import { readStore, writeStore } from './storage'

/**
 * Light ("paper") or dark ("ink"). The first paint is decided by the inline script in each page's
 * <head> (src/loader/theme.html); this module takes over from there. Until the reader picks one,
 * the site follows the system setting, live.
 */
export type Theme = 'paper' | 'ink'

const KEY = 'theme'
const html = () => document.documentElement
const system = (): Theme => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'ink' : 'paper')

export const getTheme = (): Theme => (html().dataset.theme === 'ink' ? 'ink' : 'paper')

/** Swaps every colour in one frame: no element is left fading on its own transition. */
function apply(t: Theme) {
  const root = html()
  root.classList.add('theme-swap')
  root.dataset.theme = t
  // Two frames: one to paint with transitions off, one before they come back.
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-swap')))
}

type VT = { ready: Promise<void>; finished: Promise<void> }
type DocVT = Document & { startViewTransition?: (cb: () => void) => VT }

/**
 * Sets the theme and remembers it. With `from` (the toggle's position), the new theme spreads
 * out from there as a circle, where the browser supports view transitions.
 */
export function setTheme(t: Theme, from?: { x: number; y: number }) {
  writeStore(KEY, t)
  if (t === getTheme()) return
  const doc = document as DocVT
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!from || still || !doc.startViewTransition) return apply(t)
  const vt = doc.startViewTransition(() => apply(t))
  const r = Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y))
  vt.ready
    .then(() =>
      html().animate(
        { clipPath: [`circle(0px at ${from.x}px ${from.y}px)`, `circle(${r}px at ${from.x}px ${from.y}px)`] },
        { duration: 620, easing: 'cubic-bezier(0.65, 0, 0.25, 1)', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => {})
}

export const toggleTheme = (from?: { x: number; y: number }) => setTheme(getTheme() === 'ink' ? 'paper' : 'ink', from)

const BAR = { paper: '#EEEDE7', ink: '#141413' }

/**
 * Runs once per page (src/mount.tsx): the phone's browser bar follows the theme, and the theme
 * follows the system setting as it changes, until the reader picks one themselves.
 */
export function initTheme() {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  const sync = () => meta?.setAttribute('content', BAR[getTheme()])
  new MutationObserver(sync).observe(html(), { attributes: true, attributeFilter: ['data-theme'] })
  sync()
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (!readStore(KEY)) apply(system())
  })
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb)
  mo.observe(html(), { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}

export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => 'paper' as Theme)

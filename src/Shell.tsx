import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { captureAnchor, initScroll, restoreAnchor, scrollToId } from './lib/scroll'
import { onBeforeLangChange, useLang } from './lib/i18n'
import { loaderActive, loaderDone, signalReady } from './lib/loader'
import type { SectionRef } from './data/profile'
import { Nav } from './components/Nav'
import { Ruler } from './components/Ruler'
import { Palette } from './components/Palette'

export type PageId = 'home' | 'now' | 'colophon' | 'notfound'

const THEME_COLOR = { paper: '#EEEDE7', ink: '#141413' }

/** Nav, ruler and smooth scroll shared by every page. */
export function Shell({ page, sections, children }: { page: PageId; sections?: SectionRef[]; children: ReactNode }) {
  const { lang } = useLang()
  const anchor = useRef<ReturnType<typeof captureAnchor>>(null)
  const first = useRef(true)

  useEffect(() => {
    const lenis = initScroll()
    document.documentElement.dataset.ruler = 'on'
    if (loaderActive) {
      lenis.stop()
      loaderDone.then(() => lenis.start())
    }
    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh()
      signalReady()
      // Arriving from another page with a hash (e.g. /now/ to /#lab): land on it once layout settles.
      const id = window.location.hash.slice(1)
      if (id && document.getElementById(id)) loaderDone.then(() => window.setTimeout(() => scrollToId(id), 120))
    })
  }, [])

  // The browser bar follows the page theme on phones (Work and Lab go dark).
  useEffect(() => {
    const html = document.documentElement
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (!meta) return
    const sync = () => meta.setAttribute('content', html.dataset.theme === 'ink' ? THEME_COLOR.ink : THEME_COLOR.paper)
    const mo = new MutationObserver(sync)
    mo.observe(html, { attributes: true, attributeFilter: ['data-theme'] })
    sync()
    return () => mo.disconnect()
  }, [])

  // Remember the reading position before the copy swaps…
  useEffect(() => onBeforeLangChange(() => (anchor.current = captureAnchor())), [])

  // …and put the reader back on the same spot once the new copy is laid out. Copy changes
  // length with the language, so every trigger is measured again first.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const a = anchor.current
    ScrollTrigger.refresh()
    restoreAnchor(a)
    // Odometers and fonts can still nudge heights for a frame or two.
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh()
      restoreAnchor(a)
    }, 80)
    return () => clearTimeout(id)
  }, [lang])

  return (
    <>
      <a className="skip" href={page === 'home' ? '#about' : '#main'}>
        {lang === 'id' ? 'Langsung ke konten' : 'Skip to content'}
      </a>
      <Nav page={page} />
      <Ruler sections={sections} />
      {/* Remount on language change: split-text animations are built from the copy. */}
      <main id="main" key={lang}>
        {children}
      </main>
      <Palette page={page} />
      <div className="grain" aria-hidden />
    </>
  )
}

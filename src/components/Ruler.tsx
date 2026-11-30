import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { sections as homeSections, type SectionRef } from '../data/profile'
import { getLenis, reducedMotion, scrollState, scrollToY } from '../lib/scroll'
import { Odometer } from './Odometer'
import { loaderActive, loaderDone } from '../lib/loader'
import { useT, type T } from '../lib/i18n'

type Marker = { id: string; label: T; index: string; p: number }

const PAD = 14 // px inset at both ends of the track so 0 and 100 stay readable

/**
 * The page's scrollbar, redrawn as a measuring rule.
 * - ticks swell around the needle like a magnifier, more so the faster you scroll
 * - section marks ride the rail and act as the site navigation
 * - click or drag anywhere on it to scrub the page (works with touch)
 */
export function Ruler({ sections = homeSections }: { sections?: readonly SectionRef[] }) {
  const railRef = useRef<HTMLDivElement>(null)
  const needleRef = useRef<HTMLDivElement>(null)
  const ghostRef = useRef<HTMLDivElement>(null)
  const tickRefs = useRef<HTMLSpanElement[]>([])
  const [ticks, setTicks] = useState<number[]>([])
  const [markers, setMarkers] = useState<Marker[]>([])
  const [pct, setPct] = useState(0)
  const [active, setActive] = useState('top')
  const [ghost, setGhost] = useState<number | null>(null)
  const geom = useRef({ h: 1, top: 0 })
  const drag = useRef(false)
  const t = useT()

  // Tick count follows rail height: roughly one tick every 9px, rounded to a multiple of 10.
  useLayoutEffect(() => {
    const build = () => {
      const rail = railRef.current
      if (!rail) return
      const r = rail.getBoundingClientRect()
      geom.current = { h: r.height - PAD * 2, top: r.top + PAD }
      const n = Math.max(20, Math.min(100, Math.round(geom.current.h / 9 / 10) * 10))
      setTicks((prev) => (prev.length === n + 1 ? prev : Array.from({ length: n + 1 }, (_, i) => i / n)))
    }
    build()
    window.addEventListener('resize', build)
    return () => window.removeEventListener('resize', build)
  }, [])

  // Section positions as a fraction of total scroll.
  useEffect(() => {
    const measure = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const list: Marker[] = []
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id)
        if (!el) return
        const y = s.id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY
        list.push({ id: s.id, label: s.label, index: String(i).padStart(2, '0'), p: Math.min(1, y / max) })
      })
      setMarkers((prev) => (JSON.stringify(prev) === JSON.stringify(list) ? prev : list))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    const t = window.setTimeout(measure, 1200)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      clearTimeout(t)
    }
  }, [sections])

  // Intro: ticks draw in from the edge, top to bottom.
  useEffect(() => {
    if (!ticks.length || reducedMotion) return
    // After the preloader the ticks draw in as its tape retracts into this edge.
    const tw = gsap.fromTo(
      '.ruler-tick',
      { opacity: 0 },
      { opacity: 1, duration: 0.5, stagger: { each: 0.012, from: 'start' }, delay: loaderActive ? 0.15 : 0.35, ease: 'power2.out', paused: loaderActive },
    )
    let live = true
    loaderDone.then(() => {
      if (live) tw.play()
    })
    return () => {
      live = false
      tw.kill()
    }
  }, [ticks.length])

  // Per-frame: needle, magnifier lens, readout.
  useEffect(() => {
    let lastPct = -1
    let lastActive = ''
    let lastMove = 0
    let moving = false
    const lens = new Float32Array(ticks.length)
    const step = (_t: number, dt: number) => {
      const { h } = geom.current
      const p = scrollState.p
      const needle = needleRef.current
      if (needle) needle.style.transform = `translate3d(0, ${PAD + p * h}px, 0)`

      const speed = Math.min(1, Math.abs(scrollState.vel) / 2400)
      const sigma = 0.035 + speed * 0.05
      const amp = 0.55 + speed * 0.9
      const k = 1 - Math.exp(-14 * Math.min(dt / 1000, 0.1))
      for (let i = 0; i < ticks.length; i++) {
        const d = (ticks[i] - p) / sigma
        const target = amp * Math.exp(-d * d)
        lens[i] += (target - lens[i]) * k
        const el = tickRefs.current[i]
        if (el) el.style.setProperty('--lens', lens[i].toFixed(3))
      }

      // Mobile shows the readout only while the page is moving.
      const now = performance.now()
      if (Math.abs(scrollState.vel) > 25) lastMove = now
      const m = now - lastMove < 900
      if (m !== moving) {
        moving = m
        railRef.current?.classList.toggle('is-moving', m)
      }

      const n = Math.round(p * 100)
      if (n !== lastPct) {
        lastPct = n
        setPct(n)
      }
      let cur = 'top'
      for (const m of markersRef.current) if (p >= m.p - 0.004) cur = m.id
      if (cur !== lastActive) {
        lastActive = cur
        setActive(cur)
      }
    }
    gsap.ticker.add(step)
    return () => gsap.ticker.remove(step)
  }, [ticks])

  const markersRef = useRef<Marker[]>([])
  markersRef.current = markers

  // Scrub: pointer position on the rail maps straight to scroll position.
  const toP = (clientY: number) => {
    const r = railRef.current!.getBoundingClientRect()
    return Math.min(1, Math.max(0, (clientY - r.top - PAD) / (r.height - PAD * 2)))
  }
  // A press on a section mark jumps there; a press anywhere else jumps to that spot.
  // Either way, moving more than a few pixels turns it into a scrub.
  const press = useRef<{ y: number; moved: boolean; mark: Marker | null }>({ y: 0, moved: false, mark: null })
  const onDown = (e: React.PointerEvent) => {
    const id = (e.target as HTMLElement).closest<HTMLElement>('.ruler-mark')?.dataset.id
    const mark = markersRef.current.find((m) => m.id === id) ?? null
    press.current = { y: e.clientY, moved: false, mark }
    drag.current = true
    railRef.current!.setPointerCapture(e.pointerId)
    railRef.current!.classList.add('is-drag')
    if (!mark) scrollToY(toP(e.clientY) * scrollState.max)
  }
  const onMove = (e: React.PointerEvent) => {
    const p = toP(e.clientY)
    if (e.pointerType === 'mouse') setGhost(p)
    if (!drag.current) return
    if (!press.current.moved && Math.abs(e.clientY - press.current.y) < 4) return
    press.current.moved = true
    const l = getLenis()
    if (l) l.scrollTo(p * scrollState.max, { lerp: 0.22 })
    else window.scrollTo(0, p * scrollState.max)
  }
  const onUp = (e: React.PointerEvent) => {
    const { moved, mark } = press.current
    if (drag.current && !moved && mark) scrollToY(mark.id === 'top' ? 0 : mark.p * scrollState.max)
    drag.current = false
    railRef.current?.classList.remove('is-drag')
    try {
      railRef.current?.releasePointerCapture(e.pointerId)
    } catch {}
  }

  const activeMarker = markers.find((m) => m.id === active)

  return (
    <div
      className="ruler"
      ref={railRef}
      role="scrollbar"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label={t({ en: 'Page position. Drag to scroll.', id: 'Posisi halaman. Seret untuk menggulir.' })}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={(e) => {
        press.current.moved = true
        onUp(e)
      }}
      onPointerLeave={() => setGhost(null)}
    >
      <div className="ruler-spine" />
      {ticks.map((t, i) => {
        const pctAt = Math.round(t * 100)
        // n is a multiple of 10, so majors land exactly on 0, 10, 20 … 100 percent.
        const per10 = (ticks.length - 1) / 10
        const major = i % per10 === 0
        const mid = !major && per10 % 2 === 0 && i % (per10 / 2) === 0
        return (
          <span
            key={i}
            ref={(el) => {
              if (el) tickRefs.current[i] = el
            }}
            className={`ruler-tick${major ? ' is-major' : mid ? ' is-mid' : ''}`}
            style={{ top: `calc(${PAD}px + ${t} * (100% - ${PAD * 2}px))` }}
          >
            {major && <i className="ruler-num">{pctAt}</i>}
          </span>
        )
      })}

      {markers.map((m) => (
        <button
          key={m.id}
          type="button"
          className={`ruler-mark${m.id === active ? ' is-active' : ''}`}
          style={{ top: `calc(${PAD}px + ${m.p} * (100% - ${PAD * 2}px))` }}
          data-id={m.id}
          // Pointer presses are handled on the rail; this covers keyboard activation.
          onClick={(e) => e.detail === 0 && scrollToY(m.id === 'top' ? 0 : m.p * scrollState.max)}
          aria-label={`${t({ en: 'Go to', id: 'Ke' })} ${t(m.label)}`}
        >
          <span className="ruler-mark-line" />
          <span className="ruler-mark-text">
            <b>{m.index}</b>
            {t(m.label)}
          </span>
        </button>
      ))}

      <div className="ruler-needle" ref={needleRef}>
        <span className="ruler-needle-line" />
        <span className="ruler-readout">
          <Odometer value={String(pct).padStart(3, '0')} />
          <em>{activeMarker ? t(activeMarker.label) : ''}</em>
        </span>
      </div>

      {ghost !== null && (
        <div className="ruler-ghost" ref={ghostRef} style={{ transform: `translate3d(0, ${PAD + ghost * geom.current.h}px, 0)` }}>
          <span>{String(Math.round(ghost * 100)).padStart(3, '0')}</span>
        </div>
      )}
    </div>
  )
}

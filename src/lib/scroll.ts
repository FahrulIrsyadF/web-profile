import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null

/** One Lenis instance, driven by GSAP's ticker so ScrollTrigger and the ruler read the same frame. */
export function initScroll() {
  if (lenis) return lenis
  lenis = new Lenis({
    // Touch keeps native momentum scrolling; wheel and trackpad get eased.
    lerp: reducedMotion ? 1 : 0.1,
    wheelMultiplier: 1,
    smoothWheel: !reducedMotion,
    syncTouch: false,
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function getLenis() {
  return lenis
}

export function scrollToY(y: number, immediate = false) {
  if (lenis) lenis.scrollTo(y, { immediate, duration: immediate ? 0 : 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' })
}

/**
 * Where a jump to a section should land. Sections open with a tall top padding, so landing on
 * the section's edge leaves the heading floating mid-screen and pushes the content below the
 * fold. Land the section head just under the nav instead.
 */
export function sectionY(id: string) {
  const el = document.getElementById(id)
  if (!el || id === 'top') return 0
  const top = el.getBoundingClientRect().top + window.scrollY
  const head = el.querySelector<HTMLElement>('.shead')
  if (!head) return top
  const nav = document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 0
  const headTop = head.getBoundingClientRect().top + window.scrollY
  return Math.max(top, headTop - nav - 32)
}

export function scrollToId(id: string) {
  if (id !== 'top' && !document.getElementById(id)) return
  scrollToY(sectionY(id))
}

/** Scroll progress 0..1 and velocity (px/s, smoothed), shared by everything that reacts to scroll. */
export const scrollState = { y: 0, max: 1, p: 0, vel: 0 }

let lastY = 0
gsap.ticker.add((_t, dt) => {
  const y = window.scrollY
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  const s = Math.min(dt / 1000, 0.1) || 0.016
  const v = (y - lastY) / s
  lastY = y
  scrollState.vel += (v - scrollState.vel) * (1 - Math.exp(-8 * s))
  scrollState.y = y
  scrollState.max = max
  scrollState.p = Math.min(1, Math.max(0, y / max))
})

/**
 * Where the reader is, described by content rather than pixels: "40% of the way through the
 * third section". Pixel offsets go stale when the copy changes length (a language switch),
 * and the pinned Path section alone moves everything below it by thousands of pixels.
 */
type Anchor = { index: number; f: number } | { end: true } | null

export function captureAnchor(): Anchor {
  const y = window.scrollY
  const max = document.documentElement.scrollHeight - window.innerHeight
  if (y <= 2) return null
  if (y >= max - 2) return { end: true }
  const list = document.querySelectorAll<HTMLElement>('main section')
  let index = -1
  list.forEach((el, i) => {
    if (el.getBoundingClientRect().top + y <= y + 1) index = i
  })
  if (index < 0) return null
  const el = list[index]
  const top = el.getBoundingClientRect().top + y
  return { index, f: (y - top) / Math.max(1, el.offsetHeight) }
}

export function restoreAnchor(a: Anchor) {
  if (!a) return
  let y: number
  if ('end' in a) y = document.documentElement.scrollHeight - window.innerHeight
  else {
    const el = document.querySelectorAll<HTMLElement>('main section')[a.index]
    if (!el) return
    y = el.getBoundingClientRect().top + window.scrollY + a.f * el.offsetHeight
  }
  y = Math.round(y)
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
  window.scrollTo(0, y)
  ScrollTrigger.update()
}

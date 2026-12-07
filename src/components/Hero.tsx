import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { person } from '../data/profile'
import { reducedMotion } from '../lib/scroll'
import { loaderActive, loaderDone } from '../lib/loader'
import { useLocalTime } from './Nav'
import { useT } from '../lib/i18n'

function Word({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`hero-word ${className ?? ''}`} aria-hidden>
      {text.split('').map((c, i) => (
        <span key={i} className="hero-char">
          <span>{c}</span>
        </span>
      ))}
    </span>
  )
}

/** Live width of an element, rounded, for the dimension line. */
function useWidth(ref: React.RefObject<HTMLElement>) {
  const [w, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setW(Math.round(el.getBoundingClientRect().width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  return w
}

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const crossRef = useRef<HTMLDivElement>(null)
  const width = useWidth(nameRef)
  const time = useLocalTime()
  const t = useT()

  useGSAP(
    () => {
      if (reducedMotion) return
      // With the preloader up, the intro waits (hidden) and plays as the sheet parts.
      const tl = gsap.timeline({ delay: loaderActive ? 0 : 0.15, paused: loaderActive })
      // Explicit start AND end values: a paused intro that gets reverted (StrictMode runs this
      // twice in dev) left the hidden offset behind, and a plain from() then read it as the
      // resting position, so the name stayed below its mask until the first scroll.
      tl.fromTo('.hero-char > span', { yPercent: 110, y: 0 }, { yPercent: 0, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.035 })
        .fromTo('.dim', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'expo.inOut' }, 0.4)
        // Behind the preloader the curtain is the reveal, so the copy only settles (no fade from 0).
        // That keeps it painted, and the lede (usually the LCP element) is not held back by the intro.
        .fromTo(
          '.dim-label, .hero-meta > *, .hero-foot > *',
          { opacity: loaderActive ? 1 : 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out' },
          loaderActive ? 0.25 : 0.7,
        )
      let live = true
      loaderDone.then(() => {
        if (live) tl.play()
      })

      // Scrolling away: letters lift out one by one, the name hands over to the nav.
      // Uses `y` (px), not `yPercent`: the intro owns yPercent, and sharing it made the first
      // letter's scrub tween record the intro's hidden start position.
      gsap.to('.hero-char > span', {
        y: (_i: number, el: HTMLElement) => -el.offsetHeight * 1.1,
        ease: 'none',
        stagger: { each: 0.04, from: 'start' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 35%', scrub: 0.6, invalidateOnRefresh: true },
      })
      ScrollTrigger.create({
        trigger: root.current,
        start: 'bottom 45%',
        end: 'max',
        onToggle: (self) => (document.documentElement.dataset.hero = self.isActive ? 'out' : 'in'),
      })
      gsap.to('.hero-dims', {
        opacity: 0,
        scrollTrigger: { trigger: root.current, start: 'top top', end: '30% top', scrub: true },
      })
      return () => {
        live = false
      }
    },
    { scope: root },
  )

  // Variable-weight proximity: letters near the pointer get heavier.
  useEffect(() => {
    const el = nameRef.current
    if (!el || reducedMotion) return
    const chars = Array.from(el.querySelectorAll<HTMLElement>('.hero-char'))
    const fine = window.matchMedia('(pointer: fine)').matches
    let px = -9999
    let py = -9999
    const cur = chars.map(() => 380)
    let raf = 0
    let visible = true
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      // Read every rect first, then write, so the browser lays out once per frame.
      const rects = fine ? chars.map((c) => c.getBoundingClientRect()) : null
      chars.forEach((c, i) => {
        let target = 380
        if (rects) {
          const r = rects[i]
          const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2))
          target = 380 + 520 * Math.exp(-(d * d) / (2 * 170 * 170))
        } else {
          // Touch: a slow weight wave travels through the name instead.
          target = 380 + 260 * (0.5 + 0.5 * Math.sin(t / 900 - i * 0.55))
        }
        const next = cur[i] + (target - cur[i]) * 0.12
        if (Math.abs(next - cur[i]) < 0.5 && Math.abs(target - cur[i]) < 0.5) return
        cur[i] = next
        c.style.fontVariationSettings = `"wght" ${next.toFixed(0)}`
      })
    }
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(el)
    const move = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
    }
    window.addEventListener('pointermove', move, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('pointermove', move)
    }
  }, [])

  const onMove = (e: React.PointerEvent) => {
    const el = crossRef.current
    if (e.pointerType !== 'mouse' || !el) return
    const r = root.current!.getBoundingClientRect()
    const x = Math.round(e.clientX - r.left)
    const y = Math.round(e.clientY - r.top)
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    el.classList.add('is-on')
    el.firstElementChild!.textContent = `x ${String(x).padStart(4, '0')} · y ${String(y).padStart(4, '0')}`
  }

  return (
    <section id="top" className="hero" ref={root} onPointerMove={onMove} onPointerLeave={() => crossRef.current?.classList.remove('is-on')}>
      <div className="hero-stage">
        <div className="hero-dims" aria-hidden>
          <span className="dim" />
          <span className="dim-label mono">W {width} px</span>
        </div>
        <h1 className="hero-name" ref={nameRef} aria-label={person.full}>
          <Word text="Fahrul" />
          <span className="hero-row2">
            <span className="hero-aside">
              <span className="serif">Fianto,</span>
              <span>{t({ en: 'frontend developer', id: 'frontend developer' })}</span>
            </span>
            <Word text="Irsyad" />
          </span>
        </h1>
      </div>

      {/* Below the name, so the name gets the first screen to itself. */}
      <div className="hero-meta">
        <span className="mono">Portfolio / 2026</span>
        <span className="mono">{person.coords}</span>
        <span className="mono">Banyuwangi {time}</span>
      </div>

      <div className="hero-foot">
        <p className="hero-lede">
          {t({
            en: 'I build the interfaces people actually have to use: hospital billing desks, plant shops and support queues. React, Next.js and TypeScript, aimed at screens that look good and feel easy, right down to the difficult forms.',
            id: 'Saya membuat antarmuka yang benar-benar dipakai orang setiap hari: kasir rumah sakit, toko tanaman online, sampai antrean layanan pelanggan. Sehari-hari pakai React, Next.js, dan TypeScript, dengan satu target: tampilan yang enak dilihat dan nyaman dipakai, sampai ke form rumit yang biasanya dihindari orang.',
          })}
        </p>
        <div className="hero-now">
          <span className="label">{t({ en: 'Now', id: 'Kini' })}</span>
          <span>{t({ en: 'Programmer at Rumah Sakit Rizani', id: 'Programmer di Rumah Sakit Rizani' })}</span>
          <span className="label">{t({ en: 'Hint', id: 'Petunjuk' })}</span>
          <span>
            {t({ en: 'The ruler on the right is the menu.', id: 'Penggaris di sebelah kanan itu menunya.' })}{' '}
            <span className="hide-sm">{t({ en: 'Drag it.', id: 'Coba geser.' })}</span>
            <span className="show-sm">{t({ en: 'Tap or drag it.', id: 'Ketuk atau geser.' })}</span>
          </span>
        </div>
      </div>

      <div className="hero-cross" ref={crossRef} aria-hidden>
        <span className="mono" />
      </div>
    </section>
  )
}

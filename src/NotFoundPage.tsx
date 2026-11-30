import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { reducedMotion } from './lib/scroll'
import { useT } from './lib/i18n'
import { Nav } from './components/Nav'
import { Palette, isMac, openPalette } from './components/Palette'

const TICKS = 51 // every 2%, majors every 10%

/**
 * 404, "off the scale": the needle reads along the ruler, runs past 100 and falls off the end.
 * Ticks swell under the pointer, the same magnifier as the site's scrollbar.
 */
export function NotFound() {
  const root = useRef<HTMLElement>(null)
  const tape = useRef<HTMLDivElement>(null)
  const readout = useRef<HTMLSpanElement>(null)
  const t = useT()
  const path = typeof window !== 'undefined' ? window.location.pathname : '/'

  useGSAP(
    () => {
      const r = readout.current!
      const show = (n: number) => (r.textContent = String(Math.round(n)).padStart(3, '0'))
      if (reducedMotion) {
        gsap.set('.nf-sweep', { xPercent: 100 })
        gsap.set('.nf-drop', { x: 34 })
        gsap.set('.nf-needle', { y: 40, rotation: 90 })
        gsap.set('.nf-readout', { y: 80, rotation: -8 })
        r.textContent = '404'
        r.classList.add('is-off')
        return
      }
      const count = { v: 0 }
      // fromTo throughout: explicit ends survive StrictMode's double run in dev.
      gsap
        .timeline({ delay: 0.3 })
        .fromTo('.nf-big .hero-char > span', { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06 }, 0)
        .fromTo('.nf-tk', { opacity: 0 }, { opacity: (_i: number, el: HTMLElement) => (el.classList.contains('is-major') ? 1 : 0.45), duration: 0.4, stagger: 0.008 }, 0.1)
        .fromTo('.nf-sweep', { xPercent: 0 }, { xPercent: 100, duration: 1.5, ease: 'power2.inOut' }, 0.5)
        .to(count, { v: 100, duration: 1.5, ease: 'power2.inOut', onUpdate: () => show(count.v) }, 0.5)
        // over the edge: a little further than the scale goes…
        .fromTo('.nf-drop', { x: 0 }, { x: 34, duration: 0.35, ease: 'power1.out' }, 2.0)
        .call(
          () => {
            r.textContent = '404'
            r.classList.add('is-off')
          },
          [],
          2.25,
        )
        // …and down it goes: the needle lands flat, the readout lands crooked next to it
        .fromTo('.nf-needle', { y: 0, rotation: 0 }, { y: 40, rotation: 90, duration: 0.9, ease: 'bounce.out', immediateRender: false }, 2.3)
        .fromTo('.nf-readout', { y: 0, rotation: 0 }, { y: 80, rotation: -8, duration: 1, ease: 'bounce.out', immediateRender: false }, 2.36)
        .fromTo('.nf-copy > *', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' }, 1.0)
    },
    { scope: root },
  )

  // Magnifier under the pointer (mouse only); settles back when the pointer leaves.
  useEffect(() => {
    const el = tape.current
    if (!el || reducedMotion || !window.matchMedia('(pointer: fine)').matches) return
    const ticks = Array.from(el.querySelectorAll<HTMLElement>('.nf-tk'))
    const lens = new Float32Array(ticks.length)
    let target = -1
    let raf = 0
    const step = () => {
      let moving = false
      ticks.forEach((tk, i) => {
        const d = target < 0 ? 9 : (i / (ticks.length - 1) - target) / 0.06
        const goal = target < 0 ? 0 : 1.6 * Math.exp(-d * d)
        const next = lens[i] + (goal - lens[i]) * 0.18
        if (Math.abs(next - lens[i]) > 0.002) moving = true
        lens[i] = next
        tk.style.setProperty('--lens', next.toFixed(3))
      })
      raf = moving ? requestAnimationFrame(step) : 0
    }
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(step)
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      target = e.clientY > r.top - 120 && e.clientY < r.bottom + 120 ? (e.clientX - r.left) / r.width : -1
      kick()
    }
    const leave = () => {
      target = -1
      kick()
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <>
      <Nav page="notfound" />
      <main id="main" className="nf" ref={root}>
        <div className="nf-top mono">
          <span>ERR 404</span>
          <span className="nf-path" title={path}>
            {path}
          </span>
        </div>

        <h1 className="nf-big" aria-label={t({ en: '404: page not found', id: '404: halaman tidak ditemukan' })}>
          {'404'.split('').map((c, i) => (
            <span key={i} className="hero-char" aria-hidden>
              <span>{c}</span>
            </span>
          ))}
        </h1>

        <div className="nf-tape" ref={tape} aria-hidden>
          <span className="nf-spine" />
          {Array.from({ length: TICKS }, (_, i) => (
            <span key={i} className={`nf-tk${i % 5 === 0 ? ' is-major' : ''}`} style={{ left: `${(i / (TICKS - 1)) * 100}%` }}>
              {i % 5 === 0 && <b>{i * 2}</b>}
            </span>
          ))}
          <div className="nf-sweep">
            <div className="nf-drop">
              <span className="nf-needle" />
              <span className="nf-readout mono" ref={readout}>
                000
              </span>
            </div>
          </div>
        </div>

        <div className="nf-copy">
          <p className="nf-title">
            <span className="serif">{t({ en: 'Off the scale.', id: 'Di luar skala.' })}</span>
          </p>
          <p className="nf-lede">
            {t({
              en: 'This address is not on the ruler. The link may be old, or a letter slipped while typing.',
              id: 'Alamat ini tidak ada di penggaris. Mungkin tautannya sudah lama, atau ada huruf yang salah ketik.',
            })}
          </p>
          <div className="nf-actions">
            <a className="btn-solid" href="/">
              {t({ en: 'Back to 000', id: 'Kembali ke 000' })}
            </a>
            <button type="button" className="btn-line" onClick={openPalette}>
              {t({ en: 'Open the index', id: 'Buka indeks' })}
              <kbd className="nf-kbd mono">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
            </button>
          </div>
          <nav className="nf-links mono" aria-label={t({ en: 'Pages', id: 'Halaman' })}>
            <a href="/#work">{t({ en: 'Work', id: 'Karya' })}</a>
            <a href="/#lab">Lab</a>
            <a href="/now/">{t({ en: 'Now', id: 'Kini' })}</a>
            <a href="/#contact">{t({ en: 'Contact', id: 'Kontak' })}</a>
          </nav>
        </div>
      </main>
      <Palette page="notfound" />
      <div className="grain" aria-hidden />
    </>
  )
}

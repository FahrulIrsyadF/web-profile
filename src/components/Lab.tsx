import { useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import qrcode from 'qrcode-generator'
import { labDemos, labSites } from '../data/profile'
import { reducedMotion } from '../lib/scroll'
import { SectionHead } from './SectionHead'
import { LabApps } from './LabApps'
import { useT } from '../lib/i18n'

/** QR code as SVG path data, so it inherits the theme colour. */
function useQrPath(text: string) {
  return useMemo(() => {
    const qr = qrcode(0, 'M')
    qr.addData(text)
    qr.make()
    const n = qr.getModuleCount()
    let d = ''
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`
    return { d, n }
  }, [text])
}

export function Lab() {
  const root = useRef<HTMLElement>(null)
  const t = useT()
  // The published domain when known, so a QR scanned off localhost or a preview deploy still
  // opens the real site; otherwise whatever origin this page is served from.
  const site = import.meta.env.VITE_SITE_URL || (typeof window !== 'undefined' ? window.location.origin : '')
  const labUrl = `${site}/lab/`
  const qr = useQrPath(labUrl)

  useGSAP(
    () => {
      if (reducedMotion) return
      const mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        // Each phone drifts at its own speed, so the row ripples as it passes.
        gsap.utils.toArray<HTMLElement>('.phone').forEach((p, i) => {
          gsap.fromTo(
            p,
            { y: 90 + (i % 3) * 50 },
            { y: -40 - (i % 2) * 40, ease: 'none', scrollTrigger: { trigger: '.lab-row', start: 'top bottom', end: 'bottom top', scrub: true } },
          )
        })
      })
      gsap.from('.lab-title .line > span', {
        yPercent: 105,
        duration: 1.1,
        stagger: 0.08,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.lab-title', start: 'top 80%' },
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section id="lab" className="section lab" ref={root}>
      <SectionHead index="03" label="Lab" note={t({ en: 'After hours', id: 'Di luar jam kerja' })} />
      <div className="lab-intro">
        <h3 className="lab-title">
          <span className="line">
            <span>{t({ en: 'After work, I build', id: 'Sepulang kerja, saya membuat' })}</span>
          </span>
          <span className="line">
            <span>
              <span className="serif">{t({ en: 'wedding invitations', id: 'undangan pernikahan' })}</span>{' '}
              {t({ en: 'that move.', id: 'yang terasa hidup.' })}
            </span>
          </span>
        </h3>
        <p className="lab-lede">
          {t({
            en: 'An animated invitation engine, built in my spare time, and where I chase motion, type and small interactions with no brief to hold me back. Every envelope, wax seal, sprig and stamp is drawn in code: SVG, CSS and canvas, no image files. The couple, dates, places and bank accounts in it are made up.',
            id: 'Sistem undangan digital beranimasi yang saya kerjakan di waktu luang, sekaligus tempat saya bebas bereksperimen dengan animasi, tipografi, dan interaksi kecil tanpa dibatasi brief. Semua amplop, segel lilin, ranting, dan perangkonya digambar langsung lewat kode (SVG, CSS, dan canvas) tanpa satu pun file gambar. Nama pasangan, tanggal, tempat, dan nomor rekening di dalamnya hanya fiktif.',
          })}
        </p>
      </div>

      <ol className="lab-row">
        {labDemos.map((d) => (
          <li key={d.id} className="phone">
            <a href={`/lab/#/${d.id}`} target="_blank" rel="noreferrer" className="phone-link">
              <span className="phone-frame">
                <img src={`/lab-shots/${d.id}.jpg`} alt={`Demo ${t(d.title)}`} loading="lazy" width={390} height={844} />
              </span>
              <span className="phone-meta">
                <span className="mono small">
                  {d.no} · {t(d.tag)}
                </span>
                <b>{t(d.title)}</b>
                <span className="phone-desc">{t(d.desc)}</span>
                <span className="mono small phone-tech">{d.tech}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>

      <div className="lab-foot">
        <a className="btn-solid" href="/lab/" target="_blank" rel="noreferrer">
          {t({ en: 'Open the lab', id: 'Buka Lab' })} <span aria-hidden>↗</span>
        </a>
        <div className="lab-qr hide-sm">
          <svg viewBox={`-2 -2 ${qr.n + 4} ${qr.n + 4}`} aria-hidden shapeRendering="crispEdges">
            <path d={qr.d} fill="currentColor" />
          </svg>
          <span>
            {t({ en: 'Made for phones.', id: 'Paling pas dibuka di HP.' })}
            <br />
            {t({ en: 'Scan to open it on yours.', id: 'Scan untuk membukanya di HP kamu.' })}
          </span>
        </div>
      </div>

      <LabApps />

      <div className="lab-more">
        <p className="label">{t({ en: 'Also in the lab', id: 'Juga di Lab' })}</p>
        {labSites.map((s) => (
          <article key={s.id} className="site">
            <a href={s.url} target="_blank" rel="noreferrer" className="site-shots" tabIndex={-1} aria-hidden>
              <span className="site-browser">
                <span className="site-bar mono">
                  <i />
                  <i />
                  <i />
                  <span>{s.host}</span>
                </span>
                <img src={`/lab-shots/${s.id}-desktop.jpg`} alt="" loading="lazy" width={1280} height={800} />
              </span>
              <span className="phone-frame site-phone">
                <img src={`/lab-shots/${s.id}.jpg`} alt="" loading="lazy" width={390} height={844} />
              </span>
            </a>
            <div className="site-info">
              <span className="mono small site-tag">{t(s.tag)}</span>
              <h4 className="site-title">{s.title}</h4>
              <p className="site-kicker serif">{t(s.kicker)}</p>
              <p className="site-desc">{t(s.desc)}</p>
              <dl className="case-points">
                {s.points.map((p) => (
                  <div key={t(p.k)}>
                    <dt className="mono">{t(p.k)}</dt>
                    <dd>{t(p.v)}</dd>
                  </div>
                ))}
              </dl>
              <div className="site-foot">
                <span className="mono small site-tech">{s.tech}</span>
                <a className="btn-line" href={s.url} target="_blank" rel="noreferrer">
                  {t({ en: 'Visit the site', id: 'Kunjungi situsnya' })} <span aria-hidden>↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Odometer } from './Odometer'
import { SectionHead } from './SectionHead'
import { readStore, writeStore } from '../lib/storage'
import { useT } from '../lib/i18n'

// Real doubles court, metres. y runs along the length, x across.
const L = 13.4
const W = 6.1
const NET = L / 2
const SSL = 1.98 // short service line, from the net
const LSL = 0.76 // doubles long service line, from the back
const SIDE = 0.46 // singles sideline inset
const M = 0.9 // margin around the court that still counts as "out"

type Pt = { x: number; y: number }
type Phase = 'ready' | 'flying' | 'return'

const inCourt = (p: Pt) => p.x >= 0 && p.x <= W && p.y >= 0 && p.y <= L
const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y)
const rand = (a: number, b: number) => a + Math.random() * (b - a)

export function Court() {
  const svgRef = useRef<SVGSVGElement>(null)
  const t = useT()
  const shuttle = useRef<SVGGElement>(null)
  const shadow = useRef<SVGEllipseElement>(null)
  const [vertical, setVertical] = useState(false)
  const [you, setYou] = useState<Pt>({ x: W / 2, y: L - 2.2 })
  const [them, setThem] = useState<Pt>({ x: W / 2, y: 2.2 })
  const [phase, setPhase] = useState<Phase>('ready')
  const [score, setScore] = useState({ you: 0, them: 0 })
  const [rally, setRally] = useState(0)
  const [best, setBest] = useState(() => Number(readStore('court-best') || 0))
  const [last, setLast] = useState<number | null>(null)
  const [msg, setMsg] = useState(() => t({ en: 'Tap anywhere on the far side to hit.', id: 'Ketuk di mana saja di sisi lawan untuk memukul.' }))
  const [mark, setMark] = useState<Pt | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)')
    const on = () => setVertical(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // Court metres → SVG units (centimetres). Horizontal puts "you" on the right.
  const S = 100
  const map = (p: Pt) => (vertical ? { X: p.x * S, Y: p.y * S } : { X: p.y * S, Y: p.x * S })
  const unmap = (X: number, Y: number): Pt => (vertical ? { x: X / S, y: Y / S } : { x: Y / S, y: X / S })
  const vb = vertical
    ? `${-M * S - 40} ${-M * S} ${(W + 2 * M) * S + 80} ${(L + 2 * M) * S}`
    : `${-M * S} ${-M * S - 40} ${(L + 2 * M) * S} ${(W + 2 * M) * S + 80}`

  const fly = (from: Pt, to: Pt, onDone: () => void) => {
    const a = map(from)
    const b = map(to)
    const d = dist(from, to)
    const dur = 0.45 + d * 0.06
    const g = shuttle.current!
    const sh = shadow.current!
    gsap.killTweensOf([g, sh])
    const angle = (Math.atan2(b.Y - a.Y, b.X - a.X) * 180) / Math.PI
    gsap.set(g, { attr: { transform: `translate(${a.X} ${a.Y}) rotate(${angle}) scale(1)` } })
    const o = { t: 0 }
    gsap.to(o, {
      t: 1,
      duration: dur,
      ease: 'power1.inOut',
      onUpdate: () => {
        const X = a.X + (b.X - a.X) * o.t
        const Y = a.Y + (b.Y - a.Y) * o.t
        const h = Math.sin(Math.PI * o.t) // fake height: bigger shuttle, smaller shadow
        g.setAttribute('transform', `translate(${X} ${Y - h * 90}) rotate(${angle}) scale(${1 + h * 0.9})`)
        sh.setAttribute('cx', String(X))
        sh.setAttribute('cy', String(Y))
        sh.setAttribute('rx', String(22 - h * 10))
        sh.setAttribute('opacity', String(0.35 - h * 0.2))
      },
      onComplete: onDone,
    })
  }

  const endRally = (winner: 'you' | 'them', text: string) => {
    setScore((s) => ({ ...s, [winner]: s[winner] + 1 }))
    setMsg(text)
    setRally(0)
    setPhase('ready')
  }

  const hit = (e: React.PointerEvent<SVGSVGElement>) => {
    if (phase !== 'ready') return
    const svg = svgRef.current!
    const pt = svg.createSVGPoint()
    pt.x = e.clientX
    pt.y = e.clientY
    const loc = pt.matrixTransform(svg.getScreenCTM()!.inverse())
    const target = unmap(loc.x, loc.y)
    if (target.y > NET) {
      setMsg(t({ en: 'That is your own side. Aim past the net.', id: 'Itu masih area kamu sendiri. Arahkan bolanya melewati net.' }))
      return
    }
    const d = dist(you, target)
    setLast(d)
    setMark(target)
    setPhase('flying')
    fly(you, target, () => {
      if (!inCourt(target)) return endRally('them', t({ en: `Long. ${d.toFixed(2)} m and just past the line.`, id: `Terlalu panjang. ${d.toFixed(2)} m, sedikit melewati garis.` }))
      const r = rally + 1
      setRally(r)
      if (r > best) {
        setBest(r)
        writeStore('court-best', String(r))
      }
      setThem(target)
      setMsg(r > 2 ? t({ en: `Rally ${r}. Keep it going.`, id: `Rally ${r}. Pertahankan!` }) : t({ en: 'In. Here it comes back.', id: 'Masuk. Bolanya kembali ke kamu.' }))
      setPhase('return')
      // The other side returns somewhere on your half, now and then hitting it out.
      window.setTimeout(() => {
        const out = Math.random() < 0.16
        const back: Pt = out
          ? { x: Math.random() < 0.5 ? rand(-0.6, -0.15) : rand(W + 0.15, W + 0.6), y: rand(NET + 2, L) }
          : { x: rand(SIDE + 0.2, W - SIDE - 0.2), y: rand(NET + SSL - 0.6, L - 0.4) }
        fly(target, back, () => {
          setMark(back)
          if (out) return endRally('you', t({ en: 'Their return went wide. Point to you.', id: 'Pengembalian lawan melebar keluar. Poin untuk kamu.' }))
          setYou(back)
          setPhase('ready')
        })
      }, 260)
    })
  }

  const line = (a: Pt, b: Pt, k?: string) => {
    const p = map(a)
    const q = map(b)
    return <line key={k} x1={p.X} y1={p.Y} x2={q.X} y2={q.Y} />
  }
  const P = (p: Pt) => map(p)
  const youP = P(you)
  const themP = P(them)
  const markP = mark && P(mark)
  // Side labels sit in the back alleys; on the horizontal court they turn upright to fit.
  const sideLabel = (y: number) => {
    const p = P({ x: W / 2, y })
    return { x: p.X, y: p.Y, transform: vertical ? undefined : `rotate(-90 ${p.X} ${p.Y})` }
  }

  // Dimension lines sit outside the court, like a technical drawing.
  const dimLen = vertical
    ? { a: P({ x: -0.45, y: 0 }), b: P({ x: -0.45, y: L }) }
    : { a: P({ x: -0.45, y: 0 }), b: P({ x: -0.45, y: L }) }
  const dimWid = vertical
    ? { a: P({ x: 0, y: L + 0.45 }), b: P({ x: W, y: L + 0.45 }) }
    : { a: P({ x: 0, y: L + 0.45 }), b: P({ x: W, y: L + 0.45 }) }
  const mid = (d: { a: { X: number; Y: number }; b: { X: number; Y: number } }) => ({ X: (d.a.X + d.b.X) / 2, Y: (d.a.Y + d.b.Y) / 2 })

  return (
    <section id="court" className="section court">
      <SectionHead index="07" label={t({ en: 'Off court', id: 'Lapangan' })} note={t({ en: 'Badminton, when the schedule allows', id: 'Badminton, kalau jadwalnya memungkinkan' })} />
      <div className="court-grid">
        <div className="court-info">
          <h3 className="court-title">
            {t({ en: 'Away from the keyboard,', id: 'Jauh dari keyboard, saya main' })} <span className="serif">badminton.</span>
          </h3>
          <p className="court-lede">
            {t({
              en: 'Not as often as I would like, honestly. So here is a court you can play on instead. It is drawn to scale, 13.40 by 6.10 metres, and the other side always returns.',
              id: 'Sejujurnya, tidak sesering yang saya inginkan. Jadi sebagai gantinya, ini lapangan yang bisa kamu mainkan. Ukurannya sesuai skala asli, 13,40 × 6,10 meter, dan lawanmu selalu mengembalikan bola.',
            })}
          </p>
          <div className="court-stats">
            <div>
              <span className="label">{t({ en: 'Score', id: 'Skor' })}</span>
              <span className="court-score">
                <Odometer value={String(score.you).padStart(2, '0')} />
                <i>:</i>
                <Odometer value={String(score.them).padStart(2, '0')} />
              </span>
              <span className="mono small court-sub">{t({ en: 'You · Them', id: 'Kamu · Lawan' })}</span>
            </div>
            <div>
              <span className="label">Rally</span>
              <Odometer value={String(rally).padStart(2, '0')} className="court-num" />
              <span className="mono small court-sub">
                {t({ en: 'Best', id: 'Terbaik' })} {String(best).padStart(2, '0')}
              </span>
            </div>
            <div>
              <span className="label">{t({ en: 'Last shot', id: 'Pukulan terakhir' })}</span>
              <span className="court-num mono">{last === null ? '–.–' : last.toFixed(2)}</span>
              <span className="mono small court-sub">{t({ en: 'metres', id: 'meter' })}</span>
            </div>
          </div>
          <p className="court-msg mono" aria-live="polite">
            {msg}
          </p>
        </div>

        <div className={`court-wrap${vertical ? ' is-vertical' : ''}`}>
          <svg ref={svgRef} viewBox={vb} className={`court-svg phase-${phase}`} onPointerDown={hit} role="img" aria-label={t({ en: 'Badminton court. Tap the far side to hit the shuttle.', id: 'Lapangan badminton. Ketuk sisi lawan untuk memukul kok.' })}>
            <rect className="court-zone" x={vb.split(' ')[0]} y={vb.split(' ')[1]} width="100%" height="100%" />
            <g className="court-lines">
              {(() => {
                const a = P({ x: 0, y: 0 })
                const b = P({ x: W, y: L })
                return <rect x={Math.min(a.X, b.X)} y={Math.min(a.Y, b.Y)} width={Math.abs(b.X - a.X)} height={Math.abs(b.Y - a.Y)} />
              })()}
              {line({ x: SIDE, y: 0 }, { x: SIDE, y: L }, 's1')}
              {line({ x: W - SIDE, y: 0 }, { x: W - SIDE, y: L }, 's2')}
              {line({ x: 0, y: NET - SSL }, { x: W, y: NET - SSL }, 'ss1')}
              {line({ x: 0, y: NET + SSL }, { x: W, y: NET + SSL }, 'ss2')}
              {line({ x: 0, y: LSL }, { x: W, y: LSL }, 'l1')}
              {line({ x: 0, y: L - LSL }, { x: W, y: L - LSL }, 'l2')}
              {line({ x: W / 2, y: 0 }, { x: W / 2, y: NET - SSL }, 'c1')}
              {line({ x: W / 2, y: NET + SSL }, { x: W / 2, y: L }, 'c2')}
            </g>
            <g className="court-net">
              {line({ x: -0.3, y: NET }, { x: W + 0.3, y: NET }, 'net')}
            </g>
            <g className="court-dims">
              {line({ x: -0.45, y: 0 }, { x: -0.45, y: L }, 'dl')}
              {line({ x: -0.6, y: 0 }, { x: -0.3, y: 0 }, 'dl1')}
              {line({ x: -0.6, y: L }, { x: -0.3, y: L }, 'dl2')}
              {line({ x: 0, y: L + 0.45 }, { x: W, y: L + 0.45 }, 'dw')}
              {line({ x: 0, y: L + 0.3 }, { x: 0, y: L + 0.6 }, 'dw1')}
              {line({ x: W, y: L + 0.3 }, { x: W, y: L + 0.6 }, 'dw2')}
              <text x={mid(dimLen).X} y={mid(dimLen).Y} transform={vertical ? `rotate(-90 ${mid(dimLen).X} ${mid(dimLen).Y})` : undefined} dy={vertical ? -12 : -12}>
                13.40 m
              </text>
              <text x={mid(dimWid).X} y={mid(dimWid).Y} transform={vertical ? undefined : `rotate(-90 ${mid(dimWid).X} ${mid(dimWid).Y})`} dy={-12}>
                6.10 m
              </text>
            </g>
            <text className="court-side" {...sideLabel(LSL / 2)}>
              {t({ en: 'THEM', id: 'LAWAN' })}
            </text>
            <text className="court-side" {...sideLabel(L - LSL / 2)}>
              {t({ en: 'YOU', id: 'KAMU' })}
            </text>

            {markP && <circle className="court-mark" cx={markP.X} cy={markP.Y} r={16} />}
            <circle className="player them" cx={themP.X} cy={themP.Y} r={20} />
            <circle className="player you" cx={youP.X} cy={youP.Y} r={20} />

            <ellipse ref={shadow} className="shuttle-shadow" cx={youP.X} cy={youP.Y} rx={22} ry={9} opacity={0} />
            <g ref={shuttle} transform={`translate(${youP.X} ${youP.Y})`} className="shuttle" style={{ opacity: phase === 'ready' ? 0 : 1 }}>
              <path d="M-26 -16 L4 -5 L4 5 L-26 16 Z" className="shuttle-skirt" />
              <circle cx={9} cy={0} r={7} className="shuttle-cork" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}

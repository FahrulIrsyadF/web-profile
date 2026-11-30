import { useEffect, useRef, useState } from 'react'
import { Odometer } from '../Odometer'
import { useT } from '../../lib/i18n'

const STATUSES = ['Open', 'Pending', 'Escalated', 'Resolved'] as const
type Status = (typeof STATUSES)[number]
type Ticket = { id: number; ch: string; subject: number; status: Status; fresh?: boolean }

const CHANNELS = ['WA', 'Email', 'Call', 'IG', 'FB', 'Bot']
const SUBJECTS = [
  { en: 'Refund not received yet', id: 'Refund belum masuk' },
  { en: 'Cannot log in after reset', id: 'Tidak bisa login setelah reset' },
  { en: 'Package shows delivered', id: 'Paket tercatat sudah diterima' },
  { en: 'Change delivery address', id: 'Ganti alamat pengiriman' },
  { en: 'Invoice has wrong name', id: 'Nama di invoice salah' },
  { en: 'Promo code rejected', id: 'Kode promo ditolak' },
  { en: 'Agent did not call back', id: 'Agen tidak menelepon balik' },
  { en: 'Double charge on card', id: 'Kartu tertagih dua kali' },
  { en: 'Request account deletion', id: 'Permintaan hapus akun' },
  { en: 'Order stuck in review', id: 'Pesanan tertahan di tahap review' },
]

let seq = 4810
const make = (status: Status = 'Open'): Ticket => ({
  id: ++seq,
  ch: CHANNELS[Math.floor(Math.random() * CHANNELS.length)],
  subject: Math.floor(Math.random() * SUBJECTS.length),
  status,
  fresh: true,
})

const initial: Ticket[] = [
  { ...make('Pending'), fresh: false },
  { ...make('Open'), fresh: false },
  { ...make('Escalated'), fresh: false },
  { ...make('Resolved'), fresh: false },
  { ...make('Open'), fresh: false },
]

export function TicketDemo() {
  const tr = useT()
  const [tickets, setTickets] = useState<Ticket[]>(initial)
  const [role, setRole] = useState<'agent' | 'admin'>('agent')
  const [denied, setDenied] = useState<number | null>(null)
  const root = useRef<HTMLDivElement>(null)

  // The queue only runs while it is on screen.
  useEffect(() => {
    let id = 0
    const tick = () =>
      setTickets((list) => {
        const out: Ticket[] = list.map((t) => ({ ...t, fresh: false }))
        if (Math.random() < 0.4) {
          out.unshift(make())
          if (out.length > 6) out.pop()
          return out
        }
        const movable = out.filter((t) => t.status !== 'Resolved')
        const pick = movable[Math.floor(Math.random() * movable.length)]
        if (pick) {
          const i = STATUSES.indexOf(pick.status)
          pick.status = i === 0 && Math.random() < 0.3 ? 'Escalated' : STATUSES[Math.min(3, i + 1)]
          pick.fresh = true
        }
        return out
      })
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id)
      if (e.isIntersecting) id = window.setInterval(tick, 1900)
    })
    if (root.current) io.observe(root.current)
    return () => {
      io.disconnect()
      clearInterval(id)
    }
  }, [])

  const count = (s: Status) => tickets.filter((t) => t.status === s).length + (s === 'Resolved' ? 37 : s === 'Open' ? 12 : 4)

  const act = (t: Ticket) => {
    if (role === 'agent') {
      setDenied(t.id)
      window.setTimeout(() => setDenied(null), 1600)
      return
    }
    setTickets((list) => list.filter((x) => x.id !== t.id))
  }

  return (
    <div className="demo tickets" ref={root}>
      <div className="tk-top">
        <div className="tk-counts">
          {STATUSES.map((s) => (
            <div key={s} className={`tk-count s-${s.toLowerCase()}`}>
              <span className="label">{s}</span>
              <Odometer value={String(count(s)).padStart(2, '0')} />
            </div>
          ))}
        </div>
        <div className="seg" role="radiogroup" aria-label={tr({ en: 'View as', id: 'Lihat sebagai' })}>
          {(['agent', 'admin'] as const).map((r) => (
            <button key={r} type="button" role="radio" aria-checked={role === r} className={role === r ? 'is-on' : ''} onClick={() => setRole(r)}>
              {r === 'agent' ? tr({ en: 'Agent', id: 'Agen' }) : 'Admin'}
            </button>
          ))}
        </div>
      </div>

      <ul className="tk-list">
        {tickets.map((t) => (
          <li key={t.id} className={t.fresh ? 'is-fresh' : ''}>
            <span className="tk-ch mono">{t.ch}</span>
            <span className="tk-subj">
              <span className="mono">#{t.id}</span>
              {tr(SUBJECTS[t.subject])}
            </span>
            <span className={`pill s-${t.status.toLowerCase()}`}>{t.status}</span>
            <button
              type="button"
              className={`tk-act${role === 'agent' ? ' is-locked' : ''}`}
              onClick={() => act(t)}
              aria-label={role === 'agent' ? tr({ en: 'Delete (admin only)', id: 'Hapus (khusus admin)' }) : tr({ en: 'Delete ticket', id: 'Hapus tiket' })}
            >
              {denied === t.id ? tr({ en: 'Admin only', id: 'Khusus admin' }) : role === 'agent' ? tr({ en: 'Locked', id: 'Terkunci' }) : tr({ en: 'Delete', id: 'Hapus' })}
            </button>
          </li>
        ))}
      </ul>
      <p className="demo-note mono">
        {tr({ en: 'Switch to Admin to unlock deletion. Agents can only reply.', id: 'Ganti ke Admin untuk membuka fitur hapus. Agen hanya bisa membalas tiket.' })}
      </p>
    </div>
  )
}

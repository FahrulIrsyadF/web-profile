import { useMemo, useState } from 'react'
import { Odometer } from '../Odometer'
import { useT, useLang } from '../../lib/i18n'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const DAYS_ID = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
const CLINICS = ['All', 'Pediatrics', 'Internal', 'Dental', 'Eye', 'Cardio', 'Neuro']
const CLINICS_ID: Record<string, string> = {
  All: 'Semua',
  Pediatrics: 'Anak',
  Internal: 'Penyakit Dalam',
  Dental: 'Gigi',
  Eye: 'Mata',
  Cardio: 'Jantung',
  Neuro: 'Saraf',
}

// Fictional doctors. Days are indexes into DAYS; hours are [start, end) in 24h.
const DOCTORS = [
  { name: 'dr. Anisa Rahma, Sp.A', clinic: 'Pediatrics', days: [0, 2, 4], hours: [8, 12] },
  { name: 'dr. Bagus Wicaksono, Sp.A', clinic: 'Pediatrics', days: [1, 3], hours: [15, 19] },
  { name: 'dr. Citra Lestari, Sp.PD', clinic: 'Internal', days: [0, 1, 2, 3], hours: [9, 13] },
  { name: 'dr. Dewa Prasetyo, Sp.PD', clinic: 'Internal', days: [4, 5], hours: [14, 18] },
  { name: 'drg. Eka Putri', clinic: 'Dental', days: [0, 1, 3, 5], hours: [8, 14] },
  { name: 'dr. Fajar Nugroho, Sp.M', clinic: 'Eye', days: [2, 5], hours: [10, 14] },
  { name: 'dr. Gita Maharani, Sp.JP', clinic: 'Cardio', days: [1, 4], hours: [9, 12] },
  { name: 'dr. Hadi Saputra, Sp.N', clinic: 'Neuro', days: [0, 3], hours: [16, 20] },
]

/** Day index (Mon = 0) and fractional hour in Western Indonesia Time. */
function nowWIB() {
  const parts = new Intl.DateTimeFormat('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Jakarta' })
    .formatToParts(new Date())
    .reduce<Record<string, string>>((a, p) => ((a[p.type] = p.value), a), {})
  return { day: DAYS.indexOf(parts.weekday), hour: Number(parts.hour) + Number(parts.minute) / 60 }
}

const hh = (h: number) => `${String(h).padStart(2, '0')}:00`
const STEPS = [
  { en: 'Patient & payer', id: 'Pasien & penjamin' },
  { en: 'Clinic', id: 'Poli' },
  { en: 'Doctor', id: 'Dokter' },
  { en: 'Confirm', id: 'Konfirmasi' },
]

export function DoctorDemo() {
  const tr = useT()
  const { lang } = useLang()
  const dayName = (i: number) => (lang === 'id' ? DAYS_ID[i] : DAYS[i])
  const clinicName = (c: string) => (lang === 'id' ? CLINICS_ID[c] : c)
  const now = useMemo(nowWIB, [])
  const [day, setDay] = useState(now.day < 0 || now.day === 6 ? 0 : now.day) // Sunday opens on Monday; the Sunday tab shows the empty state
  const [clinic, setClinic] = useState('All')
  const [booking, setBooking] = useState<string | null>(null)

  const list = DOCTORS.filter((d) => d.days.includes(day) && (clinic === 'All' || d.clinic === clinic))
  const status = (h: number[]) => {
    if (day !== now.day) return { t: `${hh(h[0])} – ${hh(h[1])}`, c: '' }
    if (now.hour < h[0]) return { t: tr({ en: `Starts ${hh(h[0])}`, id: `Mulai ${hh(h[0])}` }), c: 'is-soon' }
    if (now.hour < h[1]) return { t: tr({ en: `In session until ${hh(h[1])}`, id: `Praktik sampai ${hh(h[1])}` }), c: 'is-live' }
    return { t: tr({ en: 'Finished for today', id: 'Praktik hari ini sudah selesai' }), c: 'is-done' }
  }

  return (
    <div className="demo doctors">
      <div className="dr-days" role="tablist" aria-label={tr({ en: 'Day', id: 'Hari' })}>
        {DAYS.map((d, i) => (
          <button
            key={d}
            type="button"
            role="tab"
            aria-selected={day === i}
            className={`dr-day${day === i ? ' is-on' : ''}`}
            onClick={() => {
              setDay(i)
              setBooking(null)
            }}
          >
            <span>{dayName(i)}</span>
            {i === now.day && <i className="mono">{tr({ en: 'today', id: 'hari ini' })}</i>}
          </button>
        ))}
      </div>

      <div className="dr-clinics">
        {CLINICS.map((c) => (
          <button
            key={c}
            type="button"
            className={`chip${clinic === c ? ' is-on' : ''}`}
            onClick={() => {
              setClinic(c)
              setBooking(null)
            }}
          >
            {clinicName(c)}
          </button>
        ))}
      </div>

      <div className="dr-head">
        <span className="label">
          {tr({ en: 'Doctors on', id: 'Dokter yang praktik hari' })} {dayName(day)}
        </span>
        <Odometer value={String(list.length).padStart(2, '0')} className="dr-count" />
      </div>

      {day === 6 ? (
        <div className="dr-empty">
          <b>{tr({ en: 'No outpatient clinics on Sunday.', id: 'Poli rawat jalan tidak buka pada hari Minggu.' })}</b>
          <span>
            {tr({
              en: 'The emergency unit (IGD) is open 24 hours. Call it instead of waiting for Monday.',
              id: 'IGD tetap buka 24 jam. Lebih baik hubungi IGD daripada menunggu sampai hari Senin.',
            })}
          </span>
          <span className="btn-solid dr-igd">{tr({ en: 'Emergency line', id: 'Hubungi IGD' })}</span>
        </div>
      ) : list.length === 0 ? (
        <div className="dr-empty">
          <b>
            {tr({
              en: `No ${clinic.toLowerCase()} clinic on ${dayName(day)}.`,
              id: `Poli ${clinicName(clinic).toLowerCase()} tidak buka pada hari ${dayName(day)}.`,
            })}
          </b>
          <span>
            {tr({ en: 'Try', id: 'Coba hari' })}{' '}
            {DAYS.map((_, i) => i)
              .filter((i) => DOCTORS.some((d) => d.clinic === clinic && d.days.includes(i)))
              .slice(0, 3)
              .map(dayName)
              .join(', ')}
            .
          </span>
        </div>
      ) : (
        <ul className="dr-list">
          {list.map((d) => {
            const s = status(d.hours)
            return (
              <li key={d.name}>
                <div>
                  <b>{d.name}</b>
                  <span className="mono small">{clinicName(d.clinic)}</span>
                </div>
                <span className={`dr-status mono ${s.c}`}>{s.t}</span>
                <button
                  type="button"
                  className="btn-line dr-book"
                  disabled={s.c === 'is-done'}
                  onClick={() => setBooking(d.name)}
                >
                  {tr({ en: 'Book', id: 'Daftar' })}
                </button>
              </li>
            )
          })}
        </ul>
      )}

      {booking && (
        <div className="dr-booking" role="status">
          <ol>
            {STEPS.map((st, i) => (
              <li key={st.en} className={i === 1 || i === 2 ? 'is-done' : i === 0 ? 'is-now' : ''}>
                <span className="mono">{i === 1 || i === 2 ? '✓' : i + 1}</span>
                {tr(st)}
              </li>
            ))}
          </ol>
          <p>
            {tr({
              en: 'Picked from the schedule, so clinic and doctor are already filled in for',
              id: 'Karena dipilih dari jadwal, poli dan dokter sudah otomatis terisi untuk',
            })}{' '}
            <b>{booking}</b>.{' '}
            {tr({ en: 'The patient starts at step 1 and skips two.', id: 'Pasien cukup mulai dari langkah 1 dan bisa melewati dua langkah berikutnya.' })}
          </p>
        </div>
      )}
    </div>
  )
}

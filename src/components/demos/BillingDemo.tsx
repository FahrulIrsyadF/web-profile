import { useRef, useState } from 'react'
import { Odometer, rupiah } from '../Odometer'
import { useT } from '../../lib/i18n'

const ITEMS = [
  { id: 'c', name: { en: 'General practitioner consult', id: 'Konsultasi dokter umum' }, price: 75000 },
  { id: 'p', name: { en: 'Paracetamol 500 mg × 10', id: 'Paracetamol 500 mg × 10' }, price: 15000 },
  { id: 'l', name: { en: 'Complete blood count', id: 'Cek darah lengkap' }, price: 120000 },
]
const STEPS = [
  { en: 'Validate', id: 'Validasi' },
  { en: 'Payer', id: 'Penjamin' },
  { en: 'Confirm', id: 'Konfirmasi' },
  { en: 'Receipt', id: 'Struk' },
]

export function BillingDemo() {
  const t = useT()
  const [step, setStep] = useState(0)
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [error, setError] = useState('')
  const [payer, setPayer] = useState<'self' | 'bpjs'>('self')
  const [busy, setBusy] = useState(false)
  const [blocked, setBlocked] = useState(0)
  const [reveal, setReveal] = useState(false)
  const busyRef = useRef(false)

  const subtotal = ITEMS.reduce((a, b) => a + b.price, 0)
  const covered = payer === 'bpjs' ? subtotal - 15000 : 0 // drugs outside the formulary stay with the patient
  const total = subtotal - covered
  const pending = ITEMS.filter((i) => !checked[i.id]).length

  const next = () => {
    if (step === 0 && pending) {
      setError(
        t({
          en: `${pending} item${pending > 1 ? 's' : ''} still need${pending > 1 ? '' : 's'} a check before billing.`,
          id: `Masih ada ${pending} item yang perlu dicek sebelum ditagih.`,
        }),
      )
      return
    }
    setError('')
    setStep((s) => Math.min(3, s + 1))
  }

  const pay = () => {
    if (busyRef.current) {
      setBlocked((b) => b + 1)
      return
    }
    busyRef.current = true
    setBusy(true)
    window.setTimeout(() => {
      busyRef.current = false
      setBusy(false)
      setStep(3)
    }, 1400)
  }

  const reset = () => {
    setStep(0)
    setChecked({})
    setPayer('self')
    setBlocked(0)
    setError('')
  }

  return (
    <div className="demo billing">
      <div className="bill-patient">
        <div>
          <span className="label">{t({ en: 'Patient', id: 'Pasien' })}</span>
          <b>{t({ en: 'Sample Patient, 34', id: 'Pasien Contoh, 34' })}</b>
        </div>
        <div>
          <span className="label">NIK</span>
          <span className="mono">{reveal ? '3510 2208 9104 0042' : '3510 •••• •••• 0042'}</span>
        </div>
        <button
          type="button"
          className="chip"
          onPointerDown={() => setReveal(true)}
          onPointerUp={() => setReveal(false)}
          onPointerLeave={() => setReveal(false)}
          onKeyDown={(e) => e.key === ' ' && setReveal(true)}
          onKeyUp={() => setReveal(false)}
        >
          {t({ en: 'Hold to reveal', id: 'Tahan untuk melihat' })}
        </button>
      </div>

      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.en} className={i === step ? 'is-now' : i < step ? 'is-done' : ''}>
            <span className="mono">{i + 1}</span>
            {t(s)}
          </li>
        ))}
      </ol>

      <div className="bill-body">
        {step === 0 && (
          <ul className="bill-items">
            {ITEMS.map((it) => (
              <li key={it.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={!!checked[it.id]}
                    onChange={(e) => {
                      setChecked((c) => ({ ...c, [it.id]: e.target.checked }))
                      setError('')
                    }}
                  />
                  <span className="box" aria-hidden />
                  <span>{t(it.name)}</span>
                </label>
                <span className="mono">{rupiah(it.price)}</span>
              </li>
            ))}
          </ul>
        )}

        {step === 1 && (
          <div className="bill-payer">
            {(['self', 'bpjs'] as const).map((p) => (
              <button key={p} type="button" className={`payer${payer === p ? ' is-on' : ''}`} onClick={() => setPayer(p)}>
                <b>{p === 'self' ? t({ en: 'Self-pay', id: 'Umum' }) : 'BPJS Kesehatan'}</b>
                <span>
                  {p === 'self'
                    ? t({ en: 'Patient pays the full tariff', id: 'Pasien membayar tarif penuh' })
                    : t({ en: 'Claim covers listed services', id: 'Layanan yang terdaftar ditanggung oleh klaim' })}
                </span>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="bill-confirm">
            <p>{t({ en: 'Charge the patient now. Try pressing the button more than once.', id: 'Lanjutkan pembayaran. Coba tekan tombolnya beberapa kali.' })}</p>
            <button type="button" className={`btn-solid${busy ? ' is-busy' : ''}`} onClick={pay} aria-busy={busy}>
              {busy ? t({ en: 'Processing…', id: 'Memproses…' }) : `${t({ en: 'Pay', id: 'Bayar' })} ${rupiah(total)}`}
            </button>
            <span className="mono small">
              {blocked > 0
                ? t({ en: `${blocked} duplicate submission${blocked > 1 ? 's' : ''} blocked`, id: `${blocked} pengiriman ganda berhasil dicegah` })
                : t({ en: 'Duplicate guard armed', id: 'Pencegahan transaksi ganda aktif' })}
            </span>
          </div>
        )}

        {step === 3 && (
          <div className="receipt">
            <div className="receipt-head mono">
              <span>{t({ en: 'RECEIPT', id: 'KUITANSI' })}</span>
              <span>KW-2611-0042</span>
            </div>
            {ITEMS.map((it) => (
              <div key={it.id} className="receipt-row">
                <span>{t(it.name)}</span>
                <span className="mono">{rupiah(it.price)}</span>
              </div>
            ))}
            {covered > 0 && (
              <div className="receipt-row">
                <span>{t({ en: 'BPJS claim', id: 'Klaim BPJS' })}</span>
                <span className="mono">−{rupiah(covered)}</span>
              </div>
            )}
            <div className="receipt-row total">
              <span>{t({ en: 'Paid', id: 'Dibayar' })}</span>
              <span className="mono">{rupiah(total)}</span>
            </div>
            <span className="mono small">
              {t({
                en: `Charged once. ${blocked} extra click${blocked === 1 ? '' : 's'} ignored.`,
                id: `Hanya ditagih satu kali. ${blocked} klik tambahan diabaikan.`,
              })}
            </span>
          </div>
        )}
      </div>

      <div className="bill-foot">
        <div>
          <span className="label">{t({ en: 'Total due', id: 'Total tagihan' })}</span>
          <span className="bill-total mono">
            Rp <Odometer value={(step === 0 ? subtotal : total).toLocaleString('id-ID')} />
          </span>
        </div>
        {step < 2 && (
          <button type="button" className="btn-solid" onClick={next}>
            {t({ en: 'Continue', id: 'Lanjut' })}
          </button>
        )}
        {step === 3 && (
          <button type="button" className="btn-line" onClick={reset}>
            {t({ en: 'New transaction', id: 'Transaksi baru' })}
          </button>
        )}
      </div>
      <p className={`demo-error${error ? ' is-on' : ''}`} role="alert">
        {error}
      </p>
    </div>
  )
}

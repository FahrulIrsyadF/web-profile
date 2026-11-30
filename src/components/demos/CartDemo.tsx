import { useState } from 'react'
import { Odometer, rupiah } from '../Odometer'
import { PlantArt } from './PlantArt'
import { useT } from '../../lib/i18n'

const PRODUCTS = [
  { id: 'dend', name: { en: 'Dendrobium orchid', id: 'Anggrek Dendrobium' }, price: 85000, stock: 3, art: 'orchid' as const },
  { id: 'nep', name: { en: 'Nepenthes ampullaria', id: 'Kantong semar ampullaria' }, price: 120000, stock: 2, art: 'pitcher' as const },
  { id: 'mon', name: { en: 'Monstera adansonii', id: 'Monstera adansonii' }, price: 65000, stock: 5, art: 'monstera' as const },
]
const FREE_SHIP = 250000
const SHIP = 18000

export function CartDemo() {
  const t = useT()
  const [qty, setQty] = useState<Record<string, number>>({ dend: 1, nep: 0, mon: 1 })
  const [view, setView] = useState<'ui' | 'payload'>('ui')
  const [warn, setWarn] = useState<string | null>(null)

  const subtotal = PRODUCTS.reduce((a, p) => a + p.price * (qty[p.id] ?? 0), 0)
  const shipping = subtotal === 0 || subtotal >= FREE_SHIP ? 0 : SHIP
  const total = subtotal + shipping
  const progress = Math.min(1, subtotal / FREE_SHIP)

  const change = (id: string, d: number) => {
    const p = PRODUCTS.find((x) => x.id === id)!
    const n = (qty[id] ?? 0) + d
    if (n > p.stock) {
      setWarn(id)
      window.setTimeout(() => setWarn((w) => (w === id ? null : w)), 1500)
      return
    }
    setQty((q) => ({ ...q, [id]: Math.max(0, n) }))
  }

  const payload = {
    order_id: 'ISI-2611-0193',
    gross_amount: total,
    item_details: [
      ...PRODUCTS.filter((p) => qty[p.id]).map((p) => ({ id: p.id, price: p.price, quantity: qty[p.id], name: p.name.en })),
      ...(shipping ? [{ id: 'ship', price: shipping, quantity: 1, name: 'Shipping' }] : []),
    ],
  }

  return (
    <div className="demo cart">
      <div className="seg seg-right" role="tablist">
        {(['ui', 'payload'] as const).map((v) => (
          <button key={v} type="button" role="tab" aria-selected={view === v} className={view === v ? 'is-on' : ''} onClick={() => setView(v)}>
            {v === 'ui' ? t({ en: 'Cart', id: 'Keranjang' }) : 'Payload'}
          </button>
        ))}
      </div>

      {view === 'ui' ? (
        <div className="cart-grid">
          {PRODUCTS.map((p) => (
            <div key={p.id} className={`prod${qty[p.id] ? ' in-cart' : ''}`}>
              <PlantArt kind={p.art} />
              <b>{t(p.name)}</b>
              <span className="mono small">{rupiah(p.price)}</span>
              <div className="stepper">
                <button type="button" onClick={() => change(p.id, -1)} aria-label={`${t({ en: 'Remove one', id: 'Kurangi satu' })} ${t(p.name)}`}>
                  −
                </button>
                <span className="mono">{qty[p.id] ?? 0}</span>
                <button type="button" onClick={() => change(p.id, 1)} aria-label={`${t({ en: 'Add one', id: 'Tambah satu' })} ${t(p.name)}`}>
                  +
                </button>
              </div>
              <span className={`stock mono${warn === p.id ? ' is-warn' : ''}`}>
                {warn === p.id
                  ? t({ en: `Only ${p.stock} in stock`, id: `Stok tinggal ${p.stock}` })
                  : t({ en: `${p.stock - (qty[p.id] ?? 0)} left`, id: `sisa ${p.stock - (qty[p.id] ?? 0)}` })}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <pre className="payload mono" data-lenis-prevent>{JSON.stringify(payload, null, 2)}</pre>
      )}

      <div className="cart-sum">
        <div className="ship-bar">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <span className="mono small">
          {shipping === 0 && subtotal > 0
            ? t({ en: 'Free shipping unlocked', id: 'Kamu dapat gratis ongkir' })
            : t({
                en: `${rupiah(Math.max(0, FREE_SHIP - subtotal))} to free shipping`,
                id: `Belanja ${rupiah(Math.max(0, FREE_SHIP - subtotal))} lagi untuk gratis ongkir`,
              })}
        </span>
        <div className="sum-rows">
          <span>Subtotal</span>
          <span className="mono">{rupiah(subtotal)}</span>
          <span>{t({ en: 'Shipping', id: 'Ongkir' })}</span>
          <span className="mono">{shipping ? rupiah(shipping) : t({ en: 'Free', id: 'Gratis' })}</span>
        </div>
        <div className="sum-total">
          <span>Total</span>
          <span className="mono">
            Rp <Odometer value={total.toLocaleString('id-ID')} />
          </span>
        </div>
      </div>
    </div>
  )
}

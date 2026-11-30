import { memo } from 'react'

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

/** Rolling digits. Non-digit characters (separators, signs) render as static glyphs. */
export const Odometer = memo(function Odometer({ value, className = '' }: { value: string; className?: string }) {
  return (
    <span className={`odo ${className}`} aria-label={value} role="img">
      {value.split('').map((ch, i) => {
        const d = ch.charCodeAt(0) - 48
        if (d < 0 || d > 9) {
          return (
            <span key={`s${i}`} className="odo-static" aria-hidden>
              {ch}
            </span>
          )
        }
        return (
          <span key={`d${value.length - i}`} className="odo-win" aria-hidden>
            <span className="odo-col" style={{ transform: `translateY(${-d}em)` }}>
              {DIGITS.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        )
      })}
    </span>
  )
})

export const rupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Odometer } from './Odometer'
import { SectionHead } from './SectionHead'
import { useLang, useT } from '../lib/i18n'

// Each entry is a paragraph.
const statement = {
  en: [
    'Most of my work happens where mistakes are expensive. A cashier charging a patient twice. A cart that disagrees with its own total. A support agent opening a ticket they should never have seen.',
    'Given a Figma file, I build it down to the spacing, the hover states and the small screens. Without one, I shape the UI from the client, the BA and QA notes and a lot of good references, so it still looks designed. The extra hours go to the error states nobody puts in the mockup.',
  ],
  id: [
    'Kebanyakan sistem yang saya kerjakan adalah sistem yang tidak boleh salah. Kasir yang tidak sengaja menagih pasien dua kali, keranjang belanja yang totalnya meleset, atau agen layanan pelanggan yang bisa membuka tiket di luar wewenangnya.',
    'Kalau ada desain Figma, saya wujudkan sampai ke spacing, state hover, dan versi layar kecilnya. Kalau belum ada, saya susun dari kebutuhan klien, masukan tim BA dan QA, plus banyak referensi, supaya tetap enak dilihat. Sisa waktunya saya pakai untuk kasus error yang tidak pernah ada di mockup.',
  ],
}

const stats = [
  { v: 4, pad: 1, suffix: { en: 'yrs', id: 'thn' }, label: { en: 'building for production, since 2020', id: 'membangun aplikasi yang dipakai sungguhan, sejak 2020' } },
  { v: 3, pad: 1, suffix: '', label: { en: 'industries: healthcare, commerce, customer support', id: 'bidang industri: kesehatan, e-commerce, dan layanan pelanggan' } },
  { v: 378, pad: 3, suffix: '', label: { en: 'GPA out of 4.00, D4 Informatics Engineering, Politeknik Negeri Jember', id: 'IPK (skala 4,00), D4 Teknik Informatika, Politeknik Negeri Jember' }, dot: true },
]

export function About() {
  const root = useRef<HTMLElement>(null)
  const [counted, setCounted] = useState(false)
  const t = useT()
  const { lang } = useLang()

  useGSAP(
    () => {
      gsap.fromTo(
        '.reveal-word',
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: '.about-statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
      ScrollTrigger.create({ trigger: '.about-stats', start: 'top 85%', once: true, onEnter: () => setCounted(true) })
    },
    { scope: root },
  )

  return (
    <section id="about" className="section about" ref={root}>
      <SectionHead index="01" label={t({ en: 'About', id: 'Tentang' })} note={t({ en: 'What I am good at', id: 'Yang saya kerjakan' })} />
      <div className="about-statement">
        {statement[lang].map((para, pi) => (
            <p key={pi}>
              {para.split(' ').map((w, i) => (
                <span key={i} className="reveal-word">
                  {w}{' '}
                </span>
              ))}
            </p>
          ))}
      </div>
      <div className="about-stats">
        {stats.map((s) => {
          const raw = String(counted ? s.v : 0).padStart(s.pad, '0')
          const val = s.dot ? `${raw[0]}${t({ en: '.', id: ',' })}${raw.slice(1)}` : raw
          return (
            <div className="stat" key={s.v}>
              <span className="stat-num">
                <Odometer value={val} />
                {s.suffix && <small>{t(s.suffix)}</small>}
              </span>
              <span className="stat-label">{t(s.label)}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

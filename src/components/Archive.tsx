import { archive } from '../data/profile'
import { useT } from '../lib/i18n'
import { SectionHead } from './SectionHead'

export function Archive() {
  const t = useT()
  return (
    <section id="archive" className="section archive">
      <SectionHead
        index="05"
        label={t({ en: 'Archive', id: 'Arsip' })}
        note={t({ en: 'Earlier, smaller, still counted', id: 'Proyek awal yang lebih kecil, tapi tetap berarti' })}
      />
      <ol className="arch-list">
        {archive.map((a, i) => (
          <li key={i} className="arch-row" tabIndex={0}>
            <span className="arch-i mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="arch-name">{t(a.name)}</span>
            <span className="arch-org">{a.org}</span>
            <span className="arch-tags mono">{t(a.tags)}</span>
            <span className="arch-year mono">{a.year}</span>
            <span className="arch-note">
              <span>{t(a.note)}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

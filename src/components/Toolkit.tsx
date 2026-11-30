import { toolkit } from '../data/profile'
import { useT } from '../lib/i18n'
import { SectionHead } from './SectionHead'

export function Toolkit() {
  const t = useT()
  return (
    <section id="toolkit" className="section toolkit">
      <SectionHead index="06" label="Toolkit" note={t({ en: 'Spec sheet', id: 'Lembar spesifikasi' })} />
      <div className="tk-sheet">
        {toolkit.map((g, gi) => (
          <div key={gi} className="tk-group">
            <div className="tk-group-head">
              <span className="mono">{String.fromCharCode(65 + gi)}</span>
              <b>{t(g.group)}</b>
            </div>
            <ul>
              {g.items.map((it, i) => (
                <li key={i}>
                  <span className="mono">
                    {String.fromCharCode(65 + gi)}.{String(i + 1).padStart(2, '0')}
                  </span>
                  {t(it)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="tk-courses">
        <span className="label">{t({ en: 'Training', id: 'Pelatihan' })}</span>
        <span>React JS & Tailwind CSS Website Development, BuildWithAngga</span>
        <span>ReactJS Complete Course for Beginners, Udemy</span>
        <span>CSS, Bootstrap, JavaScript & PHP Stack, Udemy</span>
      </div>
    </section>
  )
}

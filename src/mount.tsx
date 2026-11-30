import React, { Component, type ReactNode } from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './styles/global.css'
import './styles/sections.css'
import './styles/pages.css'
import { LangProvider } from './lib/i18n'
import { person } from './data/profile'
import { initTheme } from './lib/theme'

/**
 * Last line of defence: one demo throwing should not leave a blank page. Shows a plain
 * fallback with a way to reload and a way to reach me.
 */
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.error(error)
    // Lift the preloader if it is still up, otherwise the fallback sits behind it.
    window.__loader?.ready()
  }
  render() {
    if (!this.state.failed) return this.props.children
    const id = document.documentElement.lang === 'id'
    return (
      <main className="crash">
        <span className="mono">ERR / {id ? 'di luar skala' : 'off the scale'}</span>
        <h1>{id ? 'Ada bagian halaman yang gagal dimuat.' : 'Part of this page failed to load.'}</h1>
        <p>
          {id ? 'Coba muat ulang. Kalau masih terjadi, kabari saya di ' : 'Try reloading. If it keeps happening, tell me at '}
          <a href={`mailto:${person.email}`}>{person.email}</a>.
        </p>
        <button type="button" className="btn-solid" onClick={() => window.location.reload()}>
          {id ? 'Muat ulang' : 'Reload'}
        </button>
      </main>
    )
  }
}

export function mount(node: ReactNode) {
  initTheme()
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <Boundary>
        <LangProvider>{node}</LangProvider>
      </Boundary>
    </React.StrictMode>,
  )
}

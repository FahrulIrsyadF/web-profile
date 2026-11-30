import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { existsSync, readFileSync, statSync } from 'node:fs'
import type { Connect, Plugin } from 'vite'
import type { ServerResponse } from 'node:http'

/**
 * Inlines src/loader/<name>.html at each `<!-- name -->` marker: the theme script in <head> and
 * the preloader after <body>. They have to run before the bundle arrives.
 */
function inlineSnippets(names: string[]): Plugin {
  const read = (name: string) =>
    readFileSync(resolve(__dirname, `src/loader/${name}.html`), 'utf8').replace(/^<!--[\s\S]*?-->\s*/, '')
  return {
    name: 'inline-snippets',
    transformIndexHtml: {
      // After Vite's own HTML pass, so the inline style and script ship exactly as written.
      order: 'post',
      handler: (html) => names.reduce((out, n) => (out.includes(`<!-- ${n} -->`) ? out.replace(`<!-- ${n} -->`, read(n)) : out), html),
    },
  }
}

/**
 * Unknown paths get 404.html with a real 404 status in dev and preview, the way static hosts
 * (Vercel, Netlify, GitHub Pages) serve it in production.
 */
function notFoundPage(): Plugin {
  // A page request whose path has no HTML file behind it (`/now` and `/now/` both resolve).
  const missing = (req: Connect.IncomingMessage, root: string) => {
    if (req.method !== 'GET' || !(req.headers.accept ?? '').includes('text/html')) return false
    let path: string
    try {
      path = decodeURIComponent((req.url ?? '/').split(/[?#]/)[0])
    } catch {
      return true // malformed escapes: not a page we have
    }
    if (path.startsWith('/@') || path.startsWith('/node_modules/')) return false
    const file = resolve(root, '.' + path)
    const candidates = path.endsWith('/') ? [resolve(file, 'index.html')] : [file, file + '.html', resolve(file, 'index.html')]
    return !candidates.some((f) => existsSync(f) && statSync(f).isFile())
  }
  // `/now` → `/now/`, as static hosts do, so the folder's index.html is found.
  const slash = (req: Connect.IncomingMessage, res: ServerResponse, root: string) => {
    const [path, query] = (req.url ?? '/').split('?')
    if (req.method !== 'GET' || path.endsWith('/') || path.includes('.')) return false
    if (!existsSync(resolve(root, '.' + path, 'index.html'))) return false
    res.statusCode = 301
    res.setHeader('Location', path + '/' + (query ? '?' + query : ''))
    res.end()
    return true
  }
  const send = (res: ServerResponse, html: string) => {
    res.statusCode = 404
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    res.end(html)
  }
  return {
    name: 'not-found-page',
    configureServer(server) {
      server.middlewares.use((req, res, next) => (slash(req, res, __dirname) ? undefined : next()))
      return () =>
        server.middlewares.use(async (req, res, next) => {
          if (!missing(req, __dirname)) return next()
          const raw = readFileSync(resolve(__dirname, '404.html'), 'utf8')
          send(res, await server.transformIndexHtml(req.url ?? '/', raw))
        })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => (slash(req, res, resolve(__dirname, 'dist')) ? undefined : next()))
      return () =>
        server.middlewares.use((req, res, next) => {
          if (!missing(req, resolve(__dirname, 'dist'))) return next()
          send(res, readFileSync(resolve(__dirname, 'dist/404.html'), 'utf8'))
        })
    },
  }
}

export default defineConfig({
  plugins: [react(), inlineSnippets(['theme', 'preloader']), notFoundPage()],
  // Multi-page: unknown paths get a real 404 in dev and preview instead of falling back to index.html.
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        now: resolve(__dirname, 'now/index.html'),
        lab: resolve(__dirname, 'lab/index.html'),
        colophon: resolve(__dirname, 'colophon/index.html'),
        notfound: resolve(__dirname, '404.html'),
      },
    },
  },
})

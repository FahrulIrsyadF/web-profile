/**
 * Web Storage that never throws. Safari with "Block all cookies", some in-app browsers and
 * sandboxed iframes throw on any access to localStorage, which would otherwise take the
 * whole React tree down with it.
 */
function store(kind: 'local' | 'session'): Storage | null {
  try {
    return kind === 'local' ? window.localStorage : window.sessionStorage
  } catch {
    return null
  }
}

export function readStore(key: string, kind: 'local' | 'session' = 'local'): string | null {
  try {
    return store(kind)?.getItem(key) ?? null
  } catch {
    return null
  }
}

export function writeStore(key: string, value: string, kind: 'local' | 'session' = 'local') {
  try {
    store(kind)?.setItem(key, value)
  } catch {
    /* blocked or full: the setting just won't survive a reload */
  }
}

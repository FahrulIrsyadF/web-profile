/**
 * Bridge to the preloader, which lives inline in the HTML (see `src/loader/`) so it paints
 * before this bundle has even downloaded. The page tells it when it is ready; animations that
 * would otherwise play under the curtain wait for `loaderDone`.
 */
type LoaderApi = { active: boolean; ready: () => void; done: Promise<void> }

declare global {
  interface Window {
    __loader?: LoaderApi
  }
}

const api = typeof window !== 'undefined' ? window.__loader : undefined

/** True while this visit is showing the preloader. */
export const loaderActive = !!api?.active
/** Resolves as the curtain starts to open (immediately when there is no preloader). */
export const loaderDone: Promise<void> = api?.done ?? Promise.resolve()
/** First paint is ready: fonts loaded, triggers measured. */
export const signalReady = () => api?.ready()

const BOOK_PAGE = /^(\/room\/[^/]+\/shelf\/[^/]+\/book\/[^/]+\/page)\/[^/]+$/

export function screenKey(pathname: string) {
  const path = pathname.replace(/\/$/, '') || '/'
  return BOOK_PAGE.exec(path)?.[1] ?? path
}

export function canTransitionScreens() {
  return typeof document !== 'undefined'
    && typeof document.startViewTransition === 'function'
    && window.CSS?.supports('selector(:active-view-transition-type(library-screen))')
}

export function allowsMotion() {
  return window.matchMedia('(prefers-reduced-motion: no-preference)').matches
}

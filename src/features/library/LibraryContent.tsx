import { Outlet, useRouterState } from '@tanstack/react-router'
import { useLayoutEffect, useRef } from 'react'
import { allowsMotion, canTransitionScreens, screenKey } from './screenTransition'
import './LibraryContent.css'

export function LibraryContent() {
  const currentScreen = useRouterState({
    select: state => screenKey(state.resolvedLocation?.pathname ?? state.location.pathname),
  })
  const previousScreen = useRef(currentScreen)
  const main = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const changed = currentScreen !== previousScreen.current
    previousScreen.current = currentScreen

    if (changed && !canTransitionScreens() && allowsMotion()) {
      const animation = main.current?.animate?.(
        [{ opacity: 0.65, transform: 'translateY(0.35rem)' }, { opacity: 1, transform: 'none' }],
        { duration: 200, easing: 'ease-out' },
      )
      return () => animation?.cancel()
    }
  }, [currentScreen])

  return <main id="contenu" tabIndex={-1} className="library-content" ref={main}><Outlet /></main>
}

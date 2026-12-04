import { createRouter } from '@tanstack/react-router'
import { allowsMotion, canTransitionScreens, screenKey } from './features/library/screenTransition'
import { LibraryError } from './features/library/LibraryError'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultErrorComponent: LibraryError,
    defaultViewTransition: canTransitionScreens() ? {
      types: ({ fromLocation, toLocation }) => {
        if (!fromLocation || screenKey(fromLocation.pathname) === screenKey(toLocation.pathname) || !allowsMotion()) {
          return false
        }
        return ['library-screen']
      },
    } : false,
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}

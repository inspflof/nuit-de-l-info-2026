import type { ReactNode } from 'react'
import { Outlet, createRootRoute, HeadContent, Link, Scripts } from '@tanstack/react-router'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '../styles/theme.css'
import '../features/library/HexButton.css'
import './SiteLayout.css'
import './MissingPage.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'La Bibliothèque de Babel' },
    ],
  }),
  component: RootComponent,
  notFoundComponent: MissingPage,
})

function RootComponent() {
  return (
    <RootDocument>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark" aria-hidden="true">⬡</span>
            <span>La Bibliothèque de Babel<small>Archives de l’infini</small></span>
          </Link>
          <nav aria-label="Navigation principale">
            <Link to="/" activeOptions={{ exact: true, includeHash: true }}><span>Accueil</span></Link>
            <Link to="/" hash="galeries" activeOptions={{ exact: true, includeHash: true }}><span>Explorer</span></Link>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="site-footer">
        <span>Figures de l’infini</span>
        <q>L’univers (que d’autres appellent la Bibliothèque)…</q>
        <span>Borges / 1941</span>
      </footer>
    </RootDocument>
  )
}

function MissingPage() {
  return (
    <section className="missing-page">
      <p className="eyebrow">Cote introuvable / 404</p>
      <h1>Ce livre n’a jamais été écrit… <em>ou n’existe pas encore</em></h1>
      <Link to="/" className="hex-button primary"><span>Revenir à l’accueil</span></Link>
    </section>
  )
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

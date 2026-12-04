import type { ReactNode } from 'react'
import { Outlet, createRootRoute, HeadContent, Link, Scripts } from '@tanstack/react-router'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '../styles/theme.css'
import '../features/library/HexButton.css'
import './SiteLayout.css'
import './MissingPage.css'
import { LibraryScene } from '../features/library/LibraryScene'
import { ENTRY_ROOM } from '../features/library/catalogue'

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
            <img className="brand-mark" src="/maquette/sceau.png" width="36" height="38" alt="" />
            <span>La Bibliothèque de Babel<small>Archives de l’infini</small></span>
          </Link>
          <nav aria-label="Navigation principale">
            <Link to="/" activeOptions={{ exact: true, includeHash: true }}><span>Accueil</span></Link>
            <Link to="/room/$roomId" params={{ roomId: ENTRY_ROOM }} activeOptions={{ exact: false }}><span>Explorer</span></Link>
            <Link to="/recherche" search={{ q: '' }}><span>Recherche</span></Link>
            <Link to="/a-propos"><span>À propos</span></Link>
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
    <LibraryScene trail="Babel / Cote introuvable" plate="Planche 07 / Le livre vide">
      <div className="missing-page">
        <p className="eyebrow">Cote introuvable / 404</p>
        <img src="/maquette/livre-vierge.png" width="470" height="284" alt="" />
        <h1>Ce livre n’a jamais été écrit… <em>ou n’existe pas encore</em></h1>
        <Link to="/" className="hex-button primary"><span>Revenir à l’accueil</span></Link>
      </div>
    </LibraryScene>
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

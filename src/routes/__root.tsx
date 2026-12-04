import type { ReactNode } from 'react'
import { createRootRoute, HeadContent, Link, Scripts } from '@tanstack/react-router'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '../styles/theme.css'
import '../features/library/HexButton.css'
import './SiteLayout.css'
import './MissingPage.css'
import { LibraryContent } from '../features/library/LibraryContent'
import { LibraryScene } from '../features/library/LibraryScene'
import { TransferMeter } from '../features/library/TransferMeter'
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
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand">
            <img className="brand-mark" src="/maquette/sceau.webp" width="36" height="38" alt="" />
            <span>La Bibliothèque de Babel</span>
          </Link>
          <nav aria-label="Navigation principale">
            <Link to="/" activeOptions={{ exact: true, includeHash: true }}><span>Accueil</span></Link>
            <Link to="/room/$roomId" params={{ roomId: ENTRY_ROOM }} activeOptions={{ exact: false }}><span>Explorer</span></Link>
            <Link to="/recherche" search={{ q: '' }}><span>Recherche</span></Link>
            <Link to="/a-propos"><span>À propos</span></Link>
          </nav>
        </div>
      </header>
      <TransferMeter />
      <LibraryContent />
    </RootDocument>
  )
}

function MissingPage() {
  return (
    <LibraryScene>
      <div className="missing-page">
        <img src="/maquette/livre-vierge.webp" width="470" height="284" alt="" />
        <h1>Cote introuvable / 404</h1>
        <p>Cette adresse ne correspond à aucune page de la bibliothèque. Vérifie le lien ou retourne à l’accueil.</p>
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

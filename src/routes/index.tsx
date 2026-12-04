import { createFileRoute, Link } from '@tanstack/react-router'
import { LibraryScene } from '../features/library/LibraryScene'
import { ENTRY_ROOM } from '../features/library/catalogue'
import { FragmentForm } from '../features/page/FragmentForm'
import './Home.css'

export const Route = createFileRoute('/')({
  loader: () => crypto.randomUUID().slice(-4),
  component: Home,
})

function Home() {
  const randomRoom = Route.useLoaderData()

  return (
    <LibraryScene trail="Babel / Atlas des galeries" plate="Planche 01 / Le seuil" className="home-scene">
      <div className="home-intro">
        <p className="eyebrow">Une fiction inspirée de Jorge Luis Borges</p>
        <h1>La Bibliothèque <em>de Babel</em></h1>
        <p className="hero-quote">Quelque part dans l’infini, un livre contient ces mots.</p>
        <div className="hero-actions">
          <Link to="/room/$roomId" params={{ roomId: ENTRY_ROOM }} className="hex-button primary">
            <span>Entrer dans la bibliothèque</span>
          </Link>
          <Link to="/room/$roomId" params={{ roomId: randomRoom }} className="hex-button">
            <span>Explorer au hasard&nbsp; ↗</span>
          </Link>
        </div>
        <FragmentForm />
      </div>
    </LibraryScene>
  )
}

import { createFileRoute, Link } from '@tanstack/react-router'
import { LibraryScene } from '../features/library/LibraryScene'
import { ENTRY_ROOM } from '../features/library/catalogue'
import { FragmentForm } from '../features/page/FragmentForm'
import './Home.css'

export const Route = createFileRoute('/')({
  loader: () => crypto.getRandomValues(new Uint16Array(1))[0].toString(16).padStart(4, '0'),
  component: Home,
})

function Home() {
  const randomRoom = Route.useLoaderData()

  return (
    <LibraryScene className="home-scene">
      <div className="home-intro">
        <h1>La Bibliothèque <em>de Babel</em></h1>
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

import { createFileRoute, Link } from '@tanstack/react-router'
import RoomList from '../features/room/RoomList'
import { createLibraryIndex, Hexagons, LibraryScene } from '../features/library/LibraryScene'
import './Home.css'

export const Route = createFileRoute('/')({
  loader: createLibraryIndex,
  component: Home,
})

function Home() {
  const rooms = Route.useLoaderData()

  return (
    <>
      <LibraryScene trail="Babel / Atlas des galeries" className="home-scene">
        <Hexagons />
        <div className="home-intro">
          <p className="eyebrow">Une fiction inspirée de Jorge Luis Borges</p>
          <h1>La Bibliothèque <em>de Babel</em></h1>
          <p className="hero-quote">Quelque part dans l’infini, un livre contient ces mots.</p>
          <div className="hero-actions">
            <Link to="/room/$roomId" params={{ roomId: rooms[0] }} className="hex-button primary">
              <span>Entrer dans la bibliothèque</span>
            </Link>
            <Link to="/room/$roomId/shelf/$shelfId" params={{ roomId: rooms[1], shelfId: rooms[2] }} className="hex-button">
              <span>Explorer au hasard&nbsp; ↗</span>
            </Link>
          </div>
        </div>
      </LibraryScene>
      <RoomList rooms={rooms} />
    </>
  )
}

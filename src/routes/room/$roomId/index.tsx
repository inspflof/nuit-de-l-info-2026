import { createFileRoute, Link } from '@tanstack/react-router'
import ShelfList from '../../../features/shelf/ShelfList'
import { createLibraryIndex, LibraryScene, shortId } from '../../../features/library/LibraryScene'
import './Gallery.css'

export const Route = createFileRoute('/room/$roomId/')({
  loader: createLibraryIndex,
  component: RoomIndex,
})

function RoomIndex() {
  const { roomId } = Route.useParams()

  return (
    <LibraryScene trail={<><Link to="/" hash="galeries"><span>Atlas des galeries</span></Link> › Galerie {shortId(roomId)}</>}>
      <div className="scene-layout">
        <div className="scene-copy">
          <h1>La galerie <em>hexagonale</em></h1>
          <p className="eyebrow">Adresse / Hex {shortId(roomId)}</p>
          <p className="scene-description">Choisissez un rayonnage sur le plan pour découvrir ses volumes.</p>
          <div className="map-legend"><span aria-hidden="true" /> Mur de rayonnages</div>
        </div>
        <ShelfList roomId={roomId} shelves={Route.useLoaderData()} />
      </div>
    </LibraryScene>
  )
}

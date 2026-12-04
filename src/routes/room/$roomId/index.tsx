import { createFileRoute, Link } from '@tanstack/react-router'
import ShelfList from '../../../features/shelf/ShelfList'
import { LibraryScene, shortId } from '../../../features/library/LibraryScene'
import './Gallery.css'

export const Route = createFileRoute('/room/$roomId/')({
  component: RoomIndex,
})

function RoomIndex() {
  const { roomId } = Route.useParams()

  return (
    <LibraryScene plate="Planche 02 / Le plan" trail={<><Link to="/atlas"><span>Atlas des galeries</span></Link> › Galerie {shortId(roomId)}</>}>
      <div className="scene-layout">
        <div className="scene-copy">
          <p className="eyebrow">01 / Topographie</p>
          <h1>La galerie <em>hexagonale</em></h1>
          <p className="eyebrow">Adresse / Hex {shortId(roomId)}</p>
          <p className="scene-description">Quatre murs de livres. Deux passages. Choisissez un mur pour approcher des rayonnages.</p>
          <div className="map-legend"><span aria-hidden="true" /> Mur de rayonnages</div>
          <div className="map-legend passage-legend"><span aria-hidden="true" /> Passage vers une autre galerie</div>
        </div>
        <ShelfList roomId={roomId} />
      </div>
    </LibraryScene>
  )
}

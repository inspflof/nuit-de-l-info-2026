import { createFileRoute, Link } from '@tanstack/react-router'
import ShelfList from '../../../features/shelf/ShelfList'
import { LibraryScene, shortId } from '../../../features/library/LibraryScene'

export const Route = createFileRoute('/room/$roomId/')({
  component: RoomIndex,
})

function RoomIndex() {
  const { roomId } = Route.useParams()

  return (
    <LibraryScene trail={<><Link to="/atlas"><span>Atlas des galeries</span></Link> › Galerie {shortId(roomId)}</>}>
      <div className="scene-layout">
        <div className="scene-copy">
          <h1>La galerie <em>hexagonale</em></h1>
          <p className="scene-description">Choisis un mur ou emprunte un passage.</p>
        </div>
        <ShelfList roomId={roomId} />
      </div>
    </LibraryScene>
  )
}

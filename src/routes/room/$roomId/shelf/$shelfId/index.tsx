import { createFileRoute, Link } from '@tanstack/react-router'
import BookList from '../../../../../features/book/BookList'
import { LibraryScene, shortId } from '../../../../../features/library/LibraryScene'
import { FEATURED_BOOK, numberLabel } from '../../../../../features/library/catalogue'

export const Route = createFileRoute('/room/$roomId/shelf/$shelfId/')({
  component: ShelfIndex,
})

function ShelfIndex() {
  const { roomId, shelfId } = Route.useParams()

  return (
    <LibraryScene trail={<><Link to="/room/$roomId" params={{ roomId }}><span>Galerie {shortId(roomId)}</span></Link></>}>
      <div className="scene-layout shelf-layout">
        <div className="scene-copy">
          <h1>Mur {numberLabel(shelfId)}</h1>
          <p className="scene-description">Choisis un volume.</p>
          <div className="featured-volume">
            <h2>Les chambres du silence</h2>
            <Link to="/room/$roomId/shelf/$shelfId/book/$bookId" params={{ roomId, shelfId, bookId: FEATURED_BOOK }} className="hex-button primary">
              <span>Ouvrir le volume →</span>
            </Link>
          </div>
        </div>
        <BookList roomId={roomId} shelfId={shelfId} />
      </div>
    </LibraryScene>
  )
}

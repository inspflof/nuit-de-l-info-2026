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
    <LibraryScene plate="Planche 03 / Les rayonnages" trail={<><Link to="/room/$roomId" params={{ roomId }}><span>Galerie {shortId(roomId)}</span></Link> › Mur {numberLabel(shelfId)}</>}>
      <div className="scene-layout shelf-layout">
        <div className="scene-copy">
          <p className="eyebrow">02 / Rayonnages</p>
          <h1>Mur {numberLabel(shelfId)}</h1>
          <p className="eyebrow">Hex {shortId(roomId)} / 5 étagères</p>
          <p className="scene-description">De la tranche au texte. Choisissez un volume pour en découvrir le contenu.</p>
          <div className="featured-volume">
            <p className="eyebrow">Volume signalé</p>
            <p>Les chambres du silence</p>
            <p className="eyebrow">Étagère 03 / Volume 17</p>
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

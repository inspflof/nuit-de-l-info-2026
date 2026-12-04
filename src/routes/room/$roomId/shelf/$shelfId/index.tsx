import { createFileRoute, Link } from '@tanstack/react-router'
import BookList from '../../../../../features/book/BookList'
import { createLibraryIndex, LibraryScene, shortId } from '../../../../../features/library/LibraryScene'

export const Route = createFileRoute('/room/$roomId/shelf/$shelfId/')({
  loader: createLibraryIndex,
  component: ShelfIndex,
})

function ShelfIndex() {
  const { roomId, shelfId } = Route.useParams()
  const books = Route.useLoaderData()

  return (
    <LibraryScene trail={<><Link to="/room/$roomId" params={{ roomId }}><span>Galerie {shortId(roomId)}</span></Link> › Rayonnage {shortId(shelfId)}</>}>
      <div className="scene-layout shelf-layout">
        <div className="scene-copy">
          <h1>Les <em>rayonnages</em></h1>
          <p className="eyebrow">Cote {shortId(shelfId)} / {books.length} volumes</p>
          <p className="scene-description">De la tranche au texte. Choisissez un volume pour en découvrir le contenu.</p>
        </div>
        <BookList roomId={roomId} shelfId={shelfId} books={books} />
      </div>
    </LibraryScene>
  )
}

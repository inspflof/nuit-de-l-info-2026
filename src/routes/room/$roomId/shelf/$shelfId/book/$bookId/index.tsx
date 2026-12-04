import { createFileRoute, Link } from '@tanstack/react-router'
import PageList from '../../../../../../../features/page/PageList'
import { createLibraryIndex, Hexagons, LibraryScene, shortId } from '../../../../../../../features/library/LibraryScene'
import '../../../../../../../features/page/Reading.css'

export const Route = createFileRoute('/room/$roomId/shelf/$shelfId/book/$bookId/')({
  loader: createLibraryIndex,
  component: RouteComponent,
})

function RouteComponent() {
  const { roomId, shelfId, bookId } = Route.useParams()

  return (
    <LibraryScene trail={<><Link to="/room/$roomId/shelf/$shelfId" params={{ roomId, shelfId }}><span>Rayonnage {shortId(shelfId)}</span></Link> › Volume {shortId(bookId)}</>}>
      <div className="scene-layout reading-layout">
        <div className="scene-copy">
          <p className="eyebrow">Salle de lecture</p>
          <h1>Le <em>volume</em></h1>
          <p className="eyebrow">Cote / {shortId(bookId)}</p>
          <p className="scene-description">Choisissez une page dans le sommaire du volume.</p>
        </div>
        <div className="open-book">
          <div className="book-frontispiece">
            <p className="eyebrow">La Bibliothèque de Babel</p>
            <Hexagons />
            <p className="frontispiece-title">Volume <em>{shortId(bookId)}</em></p>
          </div>
          <div className="book-paper">
            <h2>Sommaire</h2>
            <PageList roomId={roomId} shelfId={shelfId} bookId={bookId} pages={Route.useLoaderData()} />
          </div>
        </div>
      </div>
    </LibraryScene>
  )
}

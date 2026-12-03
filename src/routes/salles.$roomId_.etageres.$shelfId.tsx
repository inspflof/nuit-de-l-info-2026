import { createFileRoute, Link } from '@tanstack/react-router'
import { bookCount, formatNumber, requireCatalogNumber, roomCount, shelfCount } from '../library/catalog'
import { CatalogGrid, Selection } from '../library/selection'

export const Route = createFileRoute('/salles/$roomId_/etageres/$shelfId')({
  loader: ({ params }) => {
    requireCatalogNumber(params.roomId, roomCount)
    requireCatalogNumber(params.shelfId, shelfCount)
  },
  component: Books,
})

function Books() {
  const { roomId, shelfId } = Route.useParams()

  return (
    <Selection title="Choisir un livre" trail={
      <>
        <Link to="/salles/$roomId" params={{ roomId }}>Salle {formatNumber(roomId)}</Link>
        <span>Étagère {formatNumber(shelfId)}</span>
      </>
    }>
      <CatalogGrid count={bookCount} className="books">
        {(bookId) => (
          <Link to="/salles/$roomId/etageres/$shelfId/livres/$bookId" params={{ roomId, shelfId, bookId }}>
            Livre {formatNumber(bookId)}
          </Link>
        )}
      </CatalogGrid>
    </Selection>
  )
}

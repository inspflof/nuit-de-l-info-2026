import { createFileRoute, Link } from '@tanstack/react-router'
import { formatNumber, requireCatalogNumber, roomCount, shelfCount } from '../library/catalog'
import { CatalogGrid, Selection } from '../library/selection'

export const Route = createFileRoute('/salles/$roomId')({
  loader: ({ params }) => requireCatalogNumber(params.roomId, roomCount),
  component: Shelves,
})

function Shelves() {
  const { roomId } = Route.useParams()

  return (
    <Selection title="Choisir une étagère" trail={<span>Salle {formatNumber(roomId)}</span>}>
      <CatalogGrid count={shelfCount} className="shelves">
        {(shelfId) => (
          <Link to="/salles/$roomId/etageres/$shelfId" params={{ roomId, shelfId }}>
            <span className="shelf-mark" aria-hidden="true" />
            Étagère {formatNumber(shelfId)}
          </Link>
        )}
      </CatalogGrid>
    </Selection>
  )
}

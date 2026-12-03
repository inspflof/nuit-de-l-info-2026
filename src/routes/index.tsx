import { createFileRoute, Link } from '@tanstack/react-router'
import { formatNumber, roomCount } from '../library/catalog'
import { CatalogGrid, Selection } from '../library/selection'

export const Route = createFileRoute('/')({
  component: Rooms,
})

function Rooms() {
  return (
    <Selection title="Choisir une salle">
      <CatalogGrid count={roomCount} className="rooms">
        {(roomId) => (
          <Link to="/salles/$roomId" params={{ roomId }}>
            <span className="room-mark" aria-hidden="true" />
            Salle {formatNumber(roomId)}
          </Link>
        )}
      </CatalogGrid>
    </Selection>
  )
}

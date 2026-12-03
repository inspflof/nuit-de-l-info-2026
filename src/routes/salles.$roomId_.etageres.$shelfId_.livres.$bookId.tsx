import { createFileRoute, Link } from '@tanstack/react-router'
import {
  bookCount, catalogNumbers, formatNumber, isCatalogNumber, pageCount,
  requireCatalogNumber, roomCount, shelfCount,
} from '../library/catalog'
import { Selection } from '../library/selection'

export const Route = createFileRoute('/salles/$roomId_/etageres/$shelfId_/livres/$bookId')({
  validateSearch: (search): { page?: number } => {
    const page = search.page
    if ((typeof page === 'number' || typeof page === 'string') && isCatalogNumber(String(page), pageCount)) {
      return { page: Number(page) }
    }
    return {}
  },
  loader: ({ params }) => {
    requireCatalogNumber(params.roomId, roomCount)
    requireCatalogNumber(params.shelfId, shelfCount)
    requireCatalogNumber(params.bookId, bookCount)
  },
  component: Pages,
})

function Pages() {
  const { roomId, shelfId, bookId } = Route.useParams()
  const { page } = Route.useSearch()
  const navigate = Route.useNavigate()

  return (
    <Selection title="Choisir une page" trail={
      <>
        <Link to="/salles/$roomId" params={{ roomId }}>Salle {formatNumber(roomId)}</Link>
        <Link to="/salles/$roomId/etageres/$shelfId" params={{ roomId, shelfId }}>
          Étagère {formatNumber(shelfId)}
        </Link>
        <span>Livre {formatNumber(bookId)}</span>
      </>
    }>
      <div className="page-picker">
        <label htmlFor="page">Numéro de page</label>
        <select id="page" value={page ?? ''} onChange={(event) => {
          void navigate({ search: { page: Number(event.currentTarget.value) } })
        }}>
          <option value="" disabled>Sélectionner une page</option>
          {catalogNumbers(pageCount).map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <p role="status">{page ? `Page ${page} sur ${pageCount}` : `${pageCount} pages`}</p>
      </div>
    </Selection>
  )
}

import { createFileRoute, Link } from '@tanstack/react-router'
import {
  bookCount, catalogNumbers, formatNumber, isCatalogNumber, pageCount,
  requireCatalogNumber, roomCount, shelfCount,
} from '../library/catalog'
import { generatePage } from '../library/generate-page'
import { Selection } from '../library/selection'

export const Route = createFileRoute('/salles/$roomId_/etageres/$shelfId_/livres/$bookId')({
  validateSearch: (search): { page?: number } => {
    const page = search.page
    if ((typeof page === 'number' || typeof page === 'string') && isCatalogNumber(String(page), pageCount)) {
      return { page: Number(page) }
    }
    return { page: undefined }
  },
  loaderDeps: ({ search }) => ({ page: search.page ?? 1 }),
  loader: async ({ params, deps: { page } }) => {
    requireCatalogNumber(params.roomId, roomCount)
    requireCatalogNumber(params.shelfId, shelfCount)
    requireCatalogNumber(params.bookId, bookCount)
    const text = await generatePage(params.roomId, params.shelfId, params.bookId, page)
    return { page, text }
  },
  component: Pages,
})

function Pages() {
  const { roomId, shelfId, bookId } = Route.useParams()
  const { page, text } = Route.useLoaderData()
  const navigate = Route.useNavigate()

  return (
    <Selection title={`Livre ${formatNumber(bookId)}`} trail={
      <>
        <Link to="/salles/$roomId" params={{ roomId }}>Salle {formatNumber(roomId)}</Link>
        <Link to="/salles/$roomId/etageres/$shelfId" params={{ roomId, shelfId }}>
          Étagère {formatNumber(shelfId)}
        </Link>
      </>
    }>
      <div className="page-picker">
        <label htmlFor="page">Numéro de page</label>
        <select id="page" value={page} onChange={(event) => {
          void navigate({ search: { page: Number(event.currentTarget.value) } })
        }}>
          {catalogNumbers(pageCount).map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
        <p id="page-status" role="status">Page {page} sur {pageCount}</p>
        <nav className="page-navigation" aria-label="Pagination">
          {page > 1 && <Link from={Route.fullPath} to="." search={{ page: page - 1 }}>Page précédente</Link>}
          {page < pageCount && <Link from={Route.fullPath} to="." search={{ page: page + 1 }}>Page suivante</Link>}
        </nav>
      </div>
      <pre className="book-page" aria-describedby="page-status">{text}</pre>
    </Selection>
  )
}

import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { generatePage } from '../../../../../../../../features/page/generatePage.server'
import { generatePageFromSeed } from '../../../../../../../../features/page/generatePage'
import { LibraryScene, shortId } from '../../../../../../../../features/library/LibraryScene'
import '../../../../../../../../features/page/Reading.css'
import { OpenBook } from '../../../../../../../../features/page/OpenBook'
import { TurningPage } from '../../../../../../../../features/page/TurningPage'
import { fragmentFromPageId } from '../../../../../../../../features/page/fragment'
import { FEATURED_BOOK, PAGE_COUNT, numberLabel } from '../../../../../../../../features/library/catalogue'
import { MAX_ADDRESS_LENGTH, pageAddress } from '../../../../../../../../features/page/pageAddress'

function validateAddress(key: unknown): string {
  if (typeof key !== 'string' || key.length === 0 || key.length > MAX_ADDRESS_LENGTH) {
    throw notFound()
  }

  return key
}

const readPage = createServerFn({ method: 'GET' })
  .validator(validateAddress)
  .handler(({ data }) => generatePage(data))

async function loadPage(address: string) {
  const subtle = typeof window === 'undefined' ? undefined : window.crypto?.subtle
  if (subtle) {
    const digest = await subtle.digest('SHA-256', new TextEncoder().encode(address))
    return generatePageFromSeed(new DataView(digest).getUint32(0))
  }
  return readPage({ data: address })
}

export const Route = createFileRoute(
  '/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId',
)({
  staleTime: Infinity,
  loader: async ({ params: { roomId, shelfId, bookId, pageId } }) => {
    const address = validateAddress(pageAddress(roomId, shelfId, bookId, pageId))
    const page = await loadPage(address)
    const fragment = fragmentFromPageId(pageId)
    const text = fragment + page.slice(fragment.length)
    return { text, textBytes: new TextEncoder().encode(text).byteLength, isFragment: Boolean(fragment) }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { text, isFragment } = Route.useLoaderData()

  const { roomId, shelfId, bookId, pageId } = Route.useParams()

  const numericPage = /^[1-9]\d{0,2}$/.test(pageId) ? Number(pageId) : 0
  const pageLabel = isFragment ? 'Fragment' : numberLabel(pageId)

  return (
    <LibraryScene trail={<><Link to="/room/$roomId/shelf/$shelfId/book/$bookId" params={{ roomId, shelfId, bookId }}><span>Volume {shortId(bookId)}</span></Link></>}>
      <div className="scene-layout reading-layout">
        <div className="scene-copy">
          <h1>{bookId === FEATURED_BOOK ? <>Les chambres <em>du silence</em></> : <>Le livre <em>ouvert</em></>}</h1>
          <Link className="hex-button" to="/room/$roomId/shelf/$shelfId/book/$bookId" params={{ roomId, shelfId, bookId }}><span>← Retour au sommaire</span></Link>
        </div>
        <OpenBook bookId={bookId}>
          <TurningPage
            key={JSON.stringify([roomId, shelfId, bookId])}
            id={pageId}
            label={pageLabel}
            number={numericPage}
            text={text}
          />
        </OpenBook>
        {numericPage > 0 && numericPage <= PAGE_COUNT && (
          <nav className="page-turn" aria-label="Pagination">
            {numericPage > 1 && <Link className="hex-button" resetScroll={false} to="/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId" params={{ roomId, shelfId, bookId, pageId: String(numericPage - 1) }}><span>← Page précédente</span></Link>}
            <span className="eyebrow">Page {numericPage} / {PAGE_COUNT}</span>
            {numericPage < PAGE_COUNT && <Link className="hex-button" resetScroll={false} to="/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId" params={{ roomId, shelfId, bookId, pageId: String(numericPage + 1) }}><span>Page suivante →</span></Link>}
          </nav>
        )}
      </div>
    </LibraryScene>
  )
}

import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import PageList from '../../../../../../../features/page/PageList'
import { LibraryScene, shortId } from '../../../../../../../features/library/LibraryScene'
import '../../../../../../../features/page/Reading.css'
import { OpenBook } from '../../../../../../../features/page/OpenBook'
import { PagePicker } from '../../../../../../../features/page/PagePicker'
import { FEATURED_BOOK, parsePageSelection } from '../../../../../../../features/library/catalogue'

export const Route = createFileRoute('/room/$roomId/shelf/$shelfId/book/$bookId/')({
  beforeLoad: ({ params, location }) => {
    const pageId = parsePageSelection(new URLSearchParams(location.searchStr).get('page'))
    if (pageId) {
      throw redirect({
        to: '/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId',
        params: { ...params, pageId },
      })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  const { roomId, shelfId, bookId } = Route.useParams()

  return (
    <LibraryScene trail={<><Link to="/room/$roomId/shelf/$shelfId" params={{ roomId, shelfId }}><span>Rayonnage {shortId(shelfId)}</span></Link></>}>
      <div className="scene-layout reading-layout">
        <div className="scene-copy">
          <h1>{bookId === FEATURED_BOOK ? <>Les chambres <em>du silence</em></> : <>Le <em>volume</em></>}</h1>
        </div>
        <OpenBook bookId={bookId}>
          <h2>Sommaire</h2>
          <PagePicker roomId={roomId} shelfId={shelfId} bookId={bookId} />
          <PageList roomId={roomId} shelfId={shelfId} bookId={bookId} pages={Array.from({ length: 10 }, (_, index) => String(index + 1))} />
        </OpenBook>
      </div>
    </LibraryScene>
  )
}

import PageElement from './components/PageElement'
import './PageList.css'

export default function PageList({ roomId, shelfId, bookId, pages }: {
  roomId: string
  shelfId: string
  bookId: string
  pages: string[]
}) {
  return (
    <div className="page-index">
      {pages.map((pageId, index) => (
        <PageElement key={pageId} roomId={roomId} shelfId={shelfId} bookId={bookId} pageId={pageId} index={index} />
      ))}
    </div>
  )
}

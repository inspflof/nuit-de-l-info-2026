import { Link } from '@tanstack/react-router'

export default function PageElement({ roomId, shelfId, bookId, pageId, index }: {
  roomId: string
  shelfId: string
  bookId: string
  pageId: string
  index: number
}) {
  return (
    <Link className="page-link" to="/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId" params={{ roomId, shelfId, bookId, pageId }}>
      Page {String(index + 1).padStart(2, '0')}
    </Link>
  )
}

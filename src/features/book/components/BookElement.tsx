import { Link } from '@tanstack/react-router'
import { shortId } from '../../library/LibraryScene'

export default function BookElement({ roomId, shelfId, bookId, index }: {
  roomId: string
  shelfId: string
  bookId: string
  index: number
}) {
  return (
    <Link
      className="book-spine"
      to="/room/$roomId/shelf/$shelfId/book/$bookId"
      params={{ roomId, shelfId, bookId }}
      aria-label={`Volume ${index + 1}, cote ${shortId(bookId)}`}
    >
      Volume {String(index + 1).padStart(2, '0')}
    </Link>
  )
}

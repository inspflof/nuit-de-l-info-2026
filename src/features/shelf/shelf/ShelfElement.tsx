import { Link } from '@tanstack/react-router'
import { shortId } from '../../library/LibraryScene'

export default function ShelfElement({ roomId, shelfId, index }: {
  roomId: string
  shelfId: string
  index: number
}) {
  return (
    <Link
      className="wall-link"
      to="/room/$roomId/shelf/$shelfId"
      params={{ roomId, shelfId }}
      aria-label={`Rayonnage ${index + 1}, cote ${shortId(shelfId)}`}
    >
      Mur {String(index + 1).padStart(2, '0')}
    </Link>
  )
}

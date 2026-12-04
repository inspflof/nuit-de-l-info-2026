import { Link } from '@tanstack/react-router'
import { shortId } from '../../library/LibraryScene'

export default function ShelfElement({ roomId, shelfId, index }: {
  roomId: string
  shelfId: string
  index: number
}) {
  const label = `Mur ${String(index + 1).padStart(2, '0')}`

  return (
    <Link
      className="wall-link"
      data-wall={shelfId}
      to="/room/$roomId/shelf/$shelfId"
      params={{ roomId, shelfId }}
      aria-label={`${label}, cote ${shortId(shelfId)}`}
    >
      {label}
    </Link>
  )
}

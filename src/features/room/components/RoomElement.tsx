import { Link } from '@tanstack/react-router'
import { shortId } from '../../library/LibraryScene'

export default function RoomElement({ roomId }: { roomId: string }) {
  return (
    <Link className="room-link" to="/room/$roomId" params={{ roomId }}>
      Galerie : {shortId(roomId)}
    </Link>
  )
}

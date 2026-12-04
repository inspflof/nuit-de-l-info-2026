import { Link } from '@tanstack/react-router'
import ShelfElement from './shelf/ShelfElement'
import { shortId } from '../library/LibraryScene'
import { neighboringRoom, WALLS } from '../library/catalogue'
import './ShelfList.css'

export default function ShelfList({ roomId }: { roomId: string }) {
  return (
    <div className="gallery-plan">
      <div className="plan-art">
        <img src="/maquette/plan.webp" alt="" width="880" height="692" />
        <span className="plan-address eyebrow">Hex {shortId(roomId)}</span>
      </div>
      <nav className="plan-links" aria-label="Murs et passages de la galerie">
        <Link to="/room/$roomId" params={{ roomId: neighboringRoom(roomId, 1) }} className="plan-passage north">
          <span>Passage nord</span>
        </Link>
        <Link to="/room/$roomId" params={{ roomId: neighboringRoom(roomId, -1) }} className="plan-passage south">
          <span>Passage sud</span>
        </Link>
        {WALLS.map((shelfId, index) => (
          <ShelfElement key={shelfId} roomId={roomId} shelfId={shelfId} index={index} />
        ))}
      </nav>
    </div>
  )
}

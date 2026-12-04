import ShelfElement from './shelf/ShelfElement'
import { Hexagons, shortId } from '../library/LibraryScene'
import './ShelfList.css'

export default function ShelfList({ roomId, shelves }: { roomId: string; shelves: string[] }) {
  return (
    <div className="gallery-plan">
      <Hexagons />
      <span className="plan-address eyebrow">Hex {shortId(roomId)}</span>
      <div className="plan-links">
        {shelves.map((shelfId, index) => (
          <ShelfElement key={shelfId} roomId={roomId} shelfId={shelfId} index={index} />
        ))}
      </div>
    </div>
  )
}

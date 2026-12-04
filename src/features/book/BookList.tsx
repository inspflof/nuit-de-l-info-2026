import { Link } from '@tanstack/react-router'
import shelfArt from './shelfArt.json'
import './BookList.css'

export default function BookList({ roomId, shelfId }: {
  roomId: string
  shelfId: string
}) {
  return (
    <div className="shelf-scroll">
      <div className="bookcase" aria-label="Volumes du rayonnage">
        <img src="/maquette/rayonnages.png" width="894" height="621" alt="" />
        {shelfArt.map(({ top, spines }, row) => (
          <div className="bookcase-row" key={top} style={{ top: `${top}%` }}>
            <span className="bookcase-number" aria-hidden="true">0{row + 1}</span>
            {spines.map(({ title, left, width }, column) => {
              const bookId = String(row * 32 + column + 1)
              return (
                <Link
                  key={bookId}
                  to="/room/$roomId/shelf/$shelfId/book/$bookId"
                  params={{ roomId, shelfId, bookId }}
                  className="book-spine"
                  style={{ left: `${left}%`, width: `${width}%` }}
                  aria-label={`Étagère ${row + 1}, volume ${column + 1} · ${title}`}
                >
                  {title}
                </Link>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

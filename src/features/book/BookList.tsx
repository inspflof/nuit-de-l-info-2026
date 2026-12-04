import type { CSSProperties } from 'react'
import { Link } from '@tanstack/react-router'
import shelfArt from './shelfArt.json'
import './BookList.css'

export default function BookList({ roomId, shelfId }: {
  roomId: string
  shelfId: string
}) {
  return (
    <div className="shelf-scroll">
      <section className="bookcase" aria-label="Volumes du rayonnage">
        {shelfArt.map(({ top, spines }, row) => (
          <div className="bookcase-row" role="group" aria-label={`Étagère ${row + 1}`} key={top} style={{ top: `${top}%` }}>
            <span className="bookcase-number" aria-hidden="true">0{row + 1}</span>
            {spines.map(({ title, left, width }, column) => {
              const bookId = String(row * 32 + column + 1)
              return (
                <Link
                  key={bookId}
                  to="/room/$roomId/shelf/$shelfId/book/$bookId"
                  params={{ roomId, shelfId, bookId }}
                  className="book-spine"
                  style={{ '--spine-left': `${left}%`, '--spine-width': `${width}%` } as CSSProperties}
                  aria-label={`Étagère ${row + 1}, volume ${column + 1} · ${title}`}
                >
                  {title}
                </Link>
              )
            })}
          </div>
        ))}
      </section>
    </div>
  )
}

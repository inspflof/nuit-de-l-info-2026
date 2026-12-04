import type { ReactNode } from 'react'
import { Hexagons, shortId } from '../library/LibraryScene'

export function OpenBook({ bookId, children }: { bookId: string; children: ReactNode }) {
  return (
    <div className="open-book">
      <div className="book-frontispiece">
        <p className="eyebrow">La Bibliothèque de Babel</p>
        <Hexagons />
        <p className="frontispiece-title">Volume <em>{shortId(bookId)}</em></p>
      </div>
      <div className="book-paper">{children}</div>
    </div>
  )
}

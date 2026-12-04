import type { ReactNode } from 'react'
import { shortId } from '../library/LibraryScene'
import { FEATURED_BOOK } from '../library/catalogue'

export function OpenBook({ bookId, children }: { bookId: string; children: ReactNode }) {
  return (
    <div className="open-book">
      <div className="book-frontispiece">
        <p className="eyebrow">La Bibliothèque de Babel</p>
        <img className="frontispiece-art" src="/maquette/gravure.png" alt="" width="254" height="243" />
        <p className="frontispiece-title">{bookId === FEATURED_BOOK ? <>Les chambres <em>du silence</em></> : <>Volume <em>{shortId(bookId)}</em></>}</p>
        <p className="eyebrow">Les archives de l’infini</p>
      </div>
      <div className="book-paper">{children}</div>
    </div>
  )
}

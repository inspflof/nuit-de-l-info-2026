import { useNavigate } from '@tanstack/react-router'
import { useId } from 'react'
import { PAGE_COUNT, parsePageSelection } from '../library/catalogue'

export function PagePicker({ roomId, shelfId, bookId }: {
  roomId: string
  shelfId: string
  bookId: string
}) {
  const navigate = useNavigate()
  const id = useId()

  return (
    <form className="page-picker" method="get" onSubmit={event => {
      const pageId = parsePageSelection(new FormData(event.currentTarget).get('page'))
      if (!pageId) return

      event.preventDefault()
      void navigate({
        to: '/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId',
        params: { roomId, shelfId, bookId, pageId },
      })
    }}>
      <label htmlFor={id}>Aller à la page</label>
      <input id={id} type="number" inputMode="numeric" name="page" min={1} max={PAGE_COUNT} placeholder={`1–${PAGE_COUNT}`} required />
      <button type="submit">Ouvrir</button>
    </form>
  )
}

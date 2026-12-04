import { useNavigate } from '@tanstack/react-router'
import { PAGE_COUNT } from '../library/catalogue'

export function PagePicker({ roomId, shelfId, bookId }: {
  roomId: string
  shelfId: string
  bookId: string
}) {
  const navigate = useNavigate()

  return (
    <label className="page-picker">
      Aller à la page
      <select defaultValue="" onChange={event => {
        void navigate({
          to: '/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId',
          params: { roomId, shelfId, bookId, pageId: event.currentTarget.value },
        })
      }}>
        <option value="" disabled>Choisir une page</option>
        {Array.from({ length: PAGE_COUNT }, (_, index) => (
          <option value={index + 1} key={index + 1}>{index + 1}</option>
        ))}
      </select>
    </label>
  )
}

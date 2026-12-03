import { createFileRoute } from '@tanstack/react-router'
import BookList from '../../../../../features/book/BookList'

export const Route = createFileRoute(
  '/room/$roomId/shelf/$shelfId/',
)({
  component: ShelfIndex,
})

function ShelfIndex() {
  const { roomId, shelfId } = Route.useParams()

  return (
    <div>
        <BookList 
            roomId={roomId}
            shelfId={shelfId}
        />
    </div>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import PageList from '../../../../../../../features/page/PageList'

export const Route = createFileRoute(
  '/room/$roomId/shelf/$shelfId/book/$bookId/',
)({
  component: RouteComponent,
})

function RouteComponent() {
  const { roomId, shelfId, bookId } = Route.useParams()
  
  return (
    <PageList 
      roomId={roomId}
      shelfId={shelfId}
      bookId={bookId}
    />
  )
}

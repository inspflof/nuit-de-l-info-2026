import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>Hello "/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId"!</div>
  )
}

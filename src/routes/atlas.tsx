import { createFileRoute } from '@tanstack/react-router'
import RoomList from '../features/room/RoomList'
import { createLibraryIndex, LibraryScene } from '../features/library/LibraryScene'

export const Route = createFileRoute('/atlas')({
  loader: createLibraryIndex,
  component: Atlas,
})

function Atlas() {
  return (
    <LibraryScene trail="Explorer / Atlas des galeries">
      <RoomList rooms={Route.useLoaderData()} />
    </LibraryScene>
  )
}

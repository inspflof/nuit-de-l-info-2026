import { createFileRoute } from '@tanstack/react-router'
import RoomList from '../features/room/RoomList'
import { createLibraryIndex } from '../features/library/catalogue'
import { LibraryScene } from '../features/library/LibraryScene'

export const Route = createFileRoute('/atlas')({
  loader: createLibraryIndex,
  component: Atlas,
})

function Atlas() {
  return (
    <LibraryScene>
      <RoomList rooms={Route.useLoaderData()} />
    </LibraryScene>
  )
}

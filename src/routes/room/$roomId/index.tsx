import { createFileRoute } from '@tanstack/react-router'
import ShelfList from '../../../features/shelf/ShelfList'

export const Route = createFileRoute('/room/$roomId/')({
  component: RoomIndex,
})

function RoomIndex() {
  const { roomId } = Route.useParams()

  return (
    <div>
        <ShelfList 
            roomId={roomId}
        />
    </div>
  )
}

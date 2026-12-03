import { createFileRoute, useRouter } from '@tanstack/react-router'
import RoomList from '../features/room/RoomList'

export const Route = createFileRoute('/')({
  component: Home
})

function Home() {

  return (
    <RoomList />
  )
}
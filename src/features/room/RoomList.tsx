import RoomElement from './components/RoomElement'
import './RoomList.css'

export default function RoomList({ rooms }: { rooms: string[] }) {
  return (
    <section className="room-directory" id="galeries" aria-labelledby="gallery-index-title">
      <h2 id="gallery-index-title">Atlas des galeries</h2>
      <div className="room-grid">
        {rooms.map(roomId => <RoomElement key={roomId} roomId={roomId} />)}
      </div>
    </section>
  )
}

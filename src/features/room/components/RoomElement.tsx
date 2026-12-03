import { Link } from "@tanstack/react-router"
import { v7 as uuidv7 } from "uuid"

export default function RoomElement() {
    const roomId = uuidv7()
    const shortId = roomId.slice(24, 32)

    return (
        <div>
            <Link 
                to="/room/$roomId" 
                params={{ roomId }}
            >
                Room : { shortId }
            </Link>
        </div>
    )
}
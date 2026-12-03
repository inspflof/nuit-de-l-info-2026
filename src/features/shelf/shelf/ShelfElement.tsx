import { Link } from "@tanstack/react-router"
import { v7 as uuidv7 } from "uuid"

type Props = {
    roomId: string
}

export default function ShelfElement({
    roomId
}: Props) {
    const shelfId = uuidv7()
    const shortId = shelfId.slice(24, 32)

    return (
        <div>
            <Link 
                to="/room/$roomId/shelf/$shelfId" 
                params={{ roomId, shelfId }}
            >
                Shelf : { shortId }
            </Link>
        </div>
    )
}
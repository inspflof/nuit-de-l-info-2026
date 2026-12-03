import { Link } from "@tanstack/react-router"
import { v7 as uuidv7 } from "uuid"

type Props = {
    roomId: string;
    shelfId: string;
}

export default function BookElement({
    roomId,
    shelfId
}: Props) {
    const bookId = uuidv7()
    const shortId = bookId.slice(24, 32)

    return (
        <div>
            <Link 
                to="/room/$roomId/shelf/$shelfId/book/$bookId" 
                params={{ roomId, shelfId, bookId }}
            >
                Book : { shortId }
            </Link>
        </div>
    )
}
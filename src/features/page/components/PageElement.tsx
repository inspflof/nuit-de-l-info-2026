import { Link } from "@tanstack/react-router"
import { v7 as uuidv7 } from "uuid"

type Props = {
    roomId: string;
    shelfId: string;
    bookId: string;
}

export default function PageElement({
    roomId,
    shelfId,
    bookId
}: Props) {
    const pageId = uuidv7()
    const shortId = pageId.slice(24, 32)

    return (
        <div>
            <Link 
                to="/room/$roomId/shelf/$shelfId/book/$bookId/page/$pageId" 
                params={{ roomId, shelfId, bookId, pageId }}
            >
                Page : { shortId }
            </Link>
        </div>
    )
}
import PageElement from "./components/PageElement"

type Props = {
    roomId: string;
    shelfId: string;
    bookId: string;
}

export default function PageList({
    roomId,
    shelfId,
    bookId
}: Props) {
    return (
        <div>
            {Array.from({ length: 10 }, (_, index) => (
                <PageElement 
                    key={index}
                    roomId={roomId}
                    shelfId={shelfId}
                    bookId={bookId}
                />
            ))}
        </div>
    )
}
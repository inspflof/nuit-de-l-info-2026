import BookElement from "./components/BookElement"

type Props = {
    roomId: string;
    shelfId: string;
}

export default function BookList({
    roomId,
    shelfId
}: Props) {
    return (
        <div>
            {Array.from({ length: 10 }, (_, index) => (
                <BookElement 
                    key={index}
                    roomId={roomId}
                    shelfId={shelfId}
                />
            ))}
        </div>
    )
}
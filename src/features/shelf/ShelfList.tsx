import ShelfElement from "./shelf/ShelfElement"

type Props = {
    roomId: string
}

export default function ShelfList({
    roomId
}: Props) {
    return (
        <div>
            {Array.from({ length: 10 }, (_, index) => (
                <ShelfElement 
                    key={index}
                    roomId={roomId}
                />
            ))}
        </div>
    )
}
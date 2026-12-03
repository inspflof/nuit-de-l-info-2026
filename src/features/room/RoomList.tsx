import RoomElement from "./components/RoomElement"

export default function RoomList() {
    return (
        <div>
            {Array.from({ length: 10 }, (_, index) => (
                <RoomElement 
                    key={index}
                />
            ))}
        </div>
    )
}
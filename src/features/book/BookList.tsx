import BookElement from './components/BookElement'
import './BookList.css'

export default function BookList({ roomId, shelfId, books }: {
  roomId: string
  shelfId: string
  books: string[]
}) {
  return (
    <div className="bookcase" aria-label="Volumes du rayonnage">
      {books.map((bookId, index) => (
        <BookElement key={bookId} roomId={roomId} shelfId={shelfId} bookId={bookId} index={index} />
      ))}
    </div>
  )
}

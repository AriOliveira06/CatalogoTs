import type { Book } from "../types";

interface BookItemProps {
  book: Book;
  onRemove: (id: string) => void;
  onToggleStatus: (book: Book) => void;
}

function BookItem({ book, onRemove, onToggleStatus }: BookItemProps) {
  return (
    <div className="book-item">
      <h3>{book.title}</h3>
      <p>Autor: {book.author}</p>
      <p>Status: {book.status}</p>

      <div className="book-actions">
        <button onClick={() => book._id && onRemove(book._id)}>Remover</button>
        <button onClick={() => onToggleStatus(book)}>Alternar status</button>
      </div>
    </div>
  );
}

export default BookItem;
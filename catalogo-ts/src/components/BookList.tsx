import type { Book } from "../types";
import BookItem from "./BookItem";

interface BookListProps {
  books: Book[];
  onRemove: (id: string) => void;
  onToggleStatus: (book: Book) => void;
}

function BookList({ books, onRemove, onToggleStatus }: BookListProps) {
  if (books.length === 0) {
    return <p className="empty-message">Nenhum livro cadastrado.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookItem
          key={book._id ?? book.title}
          book={book}
          onRemove={onRemove}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </div>
  );
}

export default BookList;

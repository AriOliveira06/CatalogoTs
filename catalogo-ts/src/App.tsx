import { useEffect, useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import "./app.css";
import type { Book, BookFormData } from "./types";

const API_URL =
  "https://crudcrud.com/api/8606f554652f46b6ac7c80e4a06da65b/books";

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchBooks() {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  async function addBook(bookData: BookFormData) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookData),
      });

      const newBook = await response.json();
      setBooks((prev) => [...prev, newBook]);
    } catch (error) {
      console.error("Erro ao adicionar livro:", error);
    }
  }

  async function removeBook(id: string) {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (error) {
      console.error("Erro ao remover livro:", error);
    }
  }

  async function toggleStatus(book: Book) {
    if (!book._id) return;

    const updatedBook: BookFormData = {
      title: book.title,
      author: book.author,
      status: book.status === "Lido" ? "Não lido" : "Lido",
    };

    try {
      await fetch(`${API_URL}/${book._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedBook),
      });

      setBooks((prev) =>
        prev.map((b) =>
          b._id === book._id ? { ...b, status: updatedBook.status } : b,
        ),
      );
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    }
  }

  return (
    <div className="app">
      <h1>Lista de Livros</h1>

      <BookForm onAddBook={addBook} />

      {loading ? (
        <p className="loading-message">Carregando livros...</p>
      ) : (
        <BookList
          books={books}
          onRemove={removeBook}
          onToggleStatus={toggleStatus}
        />
      )}
    </div>
  );
}

export default App;

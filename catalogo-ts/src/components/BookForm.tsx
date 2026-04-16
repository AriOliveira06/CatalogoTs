import React, { useState } from "react";
import type { BookFormData } from "../types";

interface BookFormProps {
  onAddBook: (book: BookFormData) => void;
}

function BookForm({ onAddBook }: BookFormProps) {
  const [formData, setFormData] = useState<BookFormData>({
    title: "",
    author: "",
    status: "Não lido",
  });

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formData.title.trim() || !formData.author.trim()) {
      alert("Preencha título e autor.");
      return;
    }

    onAddBook(formData);

    setFormData({
      title: "",
      author: "",
      status: "Não lido",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <div>
        <input
          type="text"
          name="title"
          placeholder="Título"
          value={formData.title}
          onChange={handleChange}
        />
      </div>

      <div>
        <input
          type="text"
          name="author"
          placeholder="Autor"
          value={formData.author}
          onChange={handleChange}
        />
      </div>

      <div>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="Não lido">Não lido</option>
          <option value="Lido">Lido</option>
        </select>
      </div>

      <button type="submit">Adicionar livro</button>
    </form>
  );
}

export default BookForm;
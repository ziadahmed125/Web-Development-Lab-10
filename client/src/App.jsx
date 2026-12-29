import { useEffect, useState } from "react";
import "./App.css";

// Set at build time; falls back to the local backend
const API = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/$/, "");

const request = async (path, options) => {
  const res = await fetch(API + path, options);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
};

function App() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");

  const loadBooks = async () => {
    try {
      setBooks(await request("/books"));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const addBook = async (event) => {
    event.preventDefault();
    const form = event.target;
    const book = Object.fromEntries(new FormData(form));
    if (!book.year) delete book.year;
    try {
      await request("/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book),
      });
      form.reset();
      await loadBooks();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteBook = async (title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await request(`/books/${encodeURIComponent(title)}`, { method: "DELETE" });
      await loadBooks();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main>
      <h1>Library ({books.length})</h1>
      <form onSubmit={addBook}>
        <input name="title" placeholder="Title" aria-label="Title" required />
        <input name="author" placeholder="Author" aria-label="Author" required />
        <input name="year" type="number" placeholder="Year" aria-label="Year" />
        <button>Add book</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {books.map((book) => (
          <li key={book._id}>
            <span>
              <strong>{book.title}</strong> by {book.author}
              {book.year && ` (${book.year})`}
            </span>
            <button onClick={() => deleteBook(book.title)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;

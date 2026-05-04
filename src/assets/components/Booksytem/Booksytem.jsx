import { useEffect, useState } from "react";
import "./BookSytem.css";
import api from "../api/api";

function BookSytem() {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    try {
      const res = await api.get("/Book");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const formatText = (f) =>
    f === 0 ? "PDF" : f === 1 ? "DOCX" : "EPUB";

  return (
    <div className="page">
      <div className="container">

        <h2 className="title">📚 Books Admin</h2>

        {/* LIST ONLY */}
        <div className="grid">
          {books.length === 0 ? (
            <div className="card">Nincs elérhető könyv.</div>
          ) : (
            books.map((b) => (
              <div className="book" key={b.id}>
                <div className="book-title">{b.title}</div>
                <div className="book-desc">{b.description}</div>

                <div className="meta">Authors: {b.authors}</div>
                <div className="meta">
                  Format: {formatText(b.format)}
                </div>

                <div className="meta small">
                  {b.createdAt
                    ? new Date(b.createdAt).toLocaleString()
                    : ""}
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default BookSytem;
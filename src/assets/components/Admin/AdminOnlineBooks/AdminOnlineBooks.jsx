import { useEffect, useState } from "react";
import api from "../../api/api";
import "./AdminOnlineBooks.css";

function AdminOnlineBooks() {
  const [books, setBooks] = useState([]);
  const [file, setFile] = useState(null);
  const [attachmentId, setAttachmentId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    authors: "",
    format: 0,
  });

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

  const handleUpload = async () => {
    if (!file) return alert("Válassz fájlt!");

    try {
      const fd = new FormData();
      fd.append("file", file);

      const res = await api.post(
        "/Attachment/attachments/upload",
        fd,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setAttachmentId(res.data);
      alert("Upload sikeres");
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async () => {
    if (!attachmentId) return alert("Előbb upload!");

    try {
      await api.post("/Book/books/create", {
        ...form,
        attachmentId,
        format: Number(form.format),
      });

      setForm({ title: "", description: "", authors: "", format: 0 });
      setAttachmentId(null);
      setFile(null);

      fetchBooks();
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/Book/books/${id}`);
    fetchBooks();
  };

  const formatText = (f) =>
    f === 0 ? "PDF" : f === 1 ? "DOCX" : "EPUB";

  return (
    <div className="page">
      <div className="container">

        <h2 className="title">📚 Books Admin</h2>

        {/* UPLOAD */}
        <div className="card">
          <h3>📤 Upload file</h3>

          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button className="btn primary" onClick={handleUpload}>
            Upload Attachment
          </button>

          {attachmentId && (
            <div className="hint">
              Attachment ID: {attachmentId}
            </div>
          )}
        </div>

        {/* CREATE */}
        <div className="card">
          <h3>➕ Create Book</h3>

          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <input
            placeholder="Authors"
            value={form.authors}
            onChange={(e) =>
              setForm({ ...form, authors: e.target.value })
            }
          />

          <select
            value={form.format}
            onChange={(e) =>
              setForm({ ...form, format: e.target.value })
            }
          >
            <option value={0}>PDF</option>
            <option value={1}>DOCX</option>
            <option value={2}>EPUB</option>
          </select>

          <button className="btn primary" onClick={handleCreate}>
            Create Book
          </button>
        </div>

        {/* LIST */}
        <div className="grid">
          {books.map((b) => (
            <div className="book" key={b.id}>
              <div className="book-title">{b.title}</div>
              <div className="book-desc">{b.description}</div>

              <div className="meta">Authors: {b.authors}</div>
              <div className="meta">
                Format: {formatText(b.format)}
              </div>

              <div className="meta small">
                {new Date(b.createdAt).toLocaleString()}
              </div>

              <button
                className="btn danger"
                onClick={() => handleDelete(b.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default AdminOnlineBooks;
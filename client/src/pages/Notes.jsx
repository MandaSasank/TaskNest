
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, Pin, Search, BookOpen } from "lucide-react";
import api from "../services/api";

const blank = { title: "", content: "", subject: "", pinned: false };

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const [noteResponse, subjectResponse] = await Promise.all([
        api.get("/notes"),
        api.get("/subjects"),
      ]);
      setNotes(noteResponse.data.notes);
      setSubjects(subjectResponse.data.subjects);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load notes.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm(blank);
    setShowForm(true);
  };

  const openEdit = (note) => {
    setEditingId(note._id);
    setForm({
      title: note.title,
      content: note.content || "",
      subject: note.subject?._id || "",
      pinned: note.pinned,
    });
    setShowForm(true);
  };

  const save = async (event) => {
    event.preventDefault();
    try {
      const payload = { ...form, subject: form.subject || null };
      if (editingId) {
        await api.put(`/notes/${editingId}`, payload);
      } else {
        await api.post("/notes", payload);
      }
      setShowForm(false);
      setForm(blank);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save note.");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    try {
      await api.delete(`/notes/${id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete note.");
    }
  };

  const togglePin = async (note) => {
    try {
      await api.put(`/notes/${note._id}`, { pinned: !note.pinned });
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update note.");
    }
  };

  const filtered = notes.filter((note) => {
    const matchesSearch =
      `${note.title} ${note.content}`.toLowerCase().includes(search.toLowerCase());
    const matchesSubject =
      !subjectFilter || note.subject?._id === subjectFilter;
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <span className="eyebrow">YOUR KNOWLEDGE SPACE</span>
          <h1>My Notes</h1>
          <p>Keep your study notes and important information together.</p>
        </div>
        <button className="primary-button" onClick={openCreate}>
          <Plus size={18} /> New note
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
          <option value="">All subjects</option>
          {subjects.map((subject) => (
            <option key={subject._id} value={subject._id}>{subject.name}</option>
          ))}
        </select>
      </div>

      {showForm && (
        <div className="form-overlay">
          <form className="task-form" onSubmit={save}>
            <div className="form-heading">
              <h2>{editingId ? "Edit note" : "Create note"}</h2>
              <button type="button" className="icon-button" onClick={() => setShowForm(false)}>
                <X size={20} />
              </button>
            </div>

            <label>Title</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              maxLength={150}
              required
            />

            <label>Content</label>
            <textarea
              rows={8}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              maxLength={10000}
              placeholder="Write your notes here..."
            />

            <label>Subject</label>
            <select
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            >
              <option value="">No subject</option>
              {subjects.map((subject) => (
                <option key={subject._id} value={subject._id}>{subject.name}</option>
              ))}
            </select>

            <label className="inline-check">
              <input
                type="checkbox"
                checked={form.pinned}
                onChange={(e) => setForm({ ...form, pinned: e.target.checked })}
              />
              Pin this note
            </label>

            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button className="primary-button">
                {editingId ? "Save changes" : "Create note"}
              </button>
            </div>
          </form>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={28} />
          <h3>No notes found</h3>
          <p>Create a note to start collecting your study material.</p>
        </div>
      ) : (
        <div className="notes-grid">
          {filtered.map((note) => (
            <article className="note-card" key={note._id}>
              <div className="note-card-top">
                <span className="note-subject">
                  {note.subject?.name || "General"}
                </span>
                <div className="note-actions">
                  <button className="icon-button" title="Pin note" onClick={() => togglePin(note)}>
                    <Pin size={16} fill={note.pinned ? "currentColor" : "none"} />
                  </button>
                  <button className="icon-button" title="Edit note" onClick={() => openEdit(note)}>
                    <Pencil size={16} />
                  </button>
                  <button className="icon-button delete-icon" title="Delete note" onClick={() => remove(note._id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <h3>{note.title}</h3>
              <p>{note.content || "No content yet."}</p>
              <small>Updated {new Date(note.updatedAt).toLocaleDateString("en-IN")}</small>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

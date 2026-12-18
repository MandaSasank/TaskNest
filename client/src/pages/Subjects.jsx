
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";

const blank = {
  name: "",
  code: "",
  semester: "",
  course: "",
  color: "#345d85",
};

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState(blank);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const [subjectResponse, taskResponse, noteResponse] = await Promise.all([
        api.get("/subjects"),
        api.get("/tasks"),
        api.get("/notes"),
      ]);
      setSubjects(subjectResponse.data.subjects);
      setTasks(taskResponse.data.tasks);
      setNotes(noteResponse.data.notes);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load subjects.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openEdit = (subject) => {
    setEditingId(subject._id);
    setForm({
      name: subject.name,
      code: subject.code || "",
      semester: subject.semester || "",
      course: subject.course || "",
      color: subject.color || "#345d85",
    });
    setShowForm(true);
  };

  const save = async (event) => {
    event.preventDefault();
    try {
      if (editingId) {
        await api.put(`/subjects/${editingId}`, form);
      } else {
        await api.post("/subjects", form);
      }
      setShowForm(false);
      setForm(blank);
      setEditingId(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save subject.");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this subject? Its notes and tasks will remain, but will no longer be linked to it.")) return;
    try {
      await api.delete(`/subjects/${id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete subject.");
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <span className="eyebrow">ACADEMIC ORGANIZATION</span>
          <h1>My Subjects</h1>
          <p>Organize your courses, semesters and study materials.</p>
        </div>
        <button
          className="primary-button"
          onClick={() => {
            setEditingId(null);
            setForm(blank);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add subject
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <div className="form-overlay">
          <form className="task-form" onSubmit={save}>
            <div className="form-heading">
              <h2>{editingId ? "Edit subject" : "New subject"}</h2>
              <button type="button" className="icon-button" onClick={() => setShowForm(false)}>
                <X size={20} />
              </button>
            </div>

            <label>Subject name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              maxLength={80}
              required
            />

            <label>Subject code</label>
            <input
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              maxLength={20}
            />

            <label>Course / Program</label>
            <input
              value={form.course}
              onChange={(e) => setForm({ ...form, course: e.target.value })}
              placeholder="e.g. B.Tech CSE"
            />

            <label>Semester</label>
            <input
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              placeholder="e.g. Semester 7"
            />

            <label>Subject colour</label>
            <input
              type="color"
              value={form.color}
              onChange={(e) => setForm({ ...form, color: e.target.value })}
            />

            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button className="primary-button">
                {editingId ? "Save changes" : "Create subject"}
              </button>
            </div>
          </form>
        </div>
      )}

      {subjects.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={28} />
          <h3>No subjects yet</h3>
          <p>Add your first subject to organize your academic work.</p>
        </div>
      ) : (
        <div className="subjects-grid">
          {subjects.map((subject) => {
            const taskCount = tasks.filter((task) => task.subject === subject.name).length;
            const noteCount = notes.filter((note) => note.subject?._id === subject._id).length;

            return (
              <article className="subject-card" key={subject._id}>
                <div className="subject-color" style={{ background: subject.color }} />
                <div className="subject-card-heading">
                  <div>
                    <h3>{subject.name}</h3>
                    <span>{subject.code || "No subject code"}</span>
                  </div>
                  <div className="note-actions">
                    <button className="icon-button" onClick={() => openEdit(subject)} title="Edit">
                      <Pencil size={16} />
                    </button>
                    <button className="icon-button delete-icon" onClick={() => remove(subject._id)} title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <p>{subject.course || "Course not specified"}</p>
                <small>{subject.semester || "Semester not specified"}</small>
                <div className="subject-counts">
                  <span>{taskCount} tasks</span>
                  <span>{noteCount} notes</span>
                </div>
                <Link to={`/tasks?subject=${encodeURIComponent(subject.name)}`} className="text-link">
                  View tasks
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

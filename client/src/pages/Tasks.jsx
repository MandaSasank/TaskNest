
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  CalendarDays,
  Archive,
  ArchiveRestore,
} from "lucide-react";
import api from "../services/api";

const emptyForm = {
  title: "",
  description: "",
  subject: "General",
  dueDate: "",
  priority: "Medium",
  status: "Pending",
};

export default function Tasks() {
  const [searchParams] = useSearchParams();
  const [tasks, setTasks] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [sort, setSort] = useState("deadline");
  const [archived, setArchived] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get("/tasks", {
        params: {
          search,
          status,
          priority,
          sort,
          archived: archived ? "true" : "false",
          subject: searchParams.get("subject") || "",
        },
      });
      setTasks(response.data.tasks);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks.");
    } finally {
      setLoading(false);
    }
  }, [search, status, priority, sort, archived, searchParams]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    api.get("/subjects")
      .then((response) => setSubjects(response.data.subjects))
      .catch(() => setSubjects([]));
  }, []);

  const openCreate = () => {
    setEditingId(null);
    setForm({
      ...emptyForm,
      subject: searchParams.get("subject") || "General",
    });
    setShowForm(true);
  };

  const openEdit = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      subject: task.subject || "General",
      dueDate: new Date(task.dueDate).toLocaleDateString("en-CA"),
      priority: task.priority,
      status: task.status,
    });
    setShowForm(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, form);
      } else {
        await api.post("/tasks", form);
      }
      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save task.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Permanently delete this task?")) return;
    try {
      await api.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete task.");
    }
  };

  const updateTask = async (task, changes) => {
    try {
      await api.put(`/tasks/${task._id}`, changes);
      await fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update task.");
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const isOverdue = (task) =>
    task.status !== "Completed" &&
    new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0));

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <span className="eyebrow">YOUR WORKSPACE</span>
          <h1>{archived ? "Archived Tasks" : "My Tasks"}</h1>
          <p>Manage assignments, priorities and academic deadlines.</p>
        </div>
        {!archived && (
          <button className="primary-button" onClick={openCreate}>
            <Plus size={18} /> Add task
          </button>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="task-toolbar">
        <button
          className={`secondary-button ${!archived ? "toolbar-active" : ""}`}
          onClick={() => setArchived(false)}
        >
          Active tasks
        </button>
        <button
          className={`secondary-button ${archived ? "toolbar-active" : ""}`}
          onClick={() => setArchived(true)}
        >
          <Archive size={16} /> Archived
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            placeholder="Search tasks..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select value={priority} onChange={(event) => setPriority(event.target.value)}>
          <option value="">All priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <select value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="deadline">Due date</option>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="priority">Priority</option>
        </select>
      </div>

      {showForm && (
        <div className="form-overlay">
          <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <h2>{editingId ? "Edit task" : "Create a task"}</h2>
              <button type="button" className="icon-button" onClick={() => setShowForm(false)}>
                <X size={20} />
              </button>
            </div>

            <label>Task title</label>
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="Enter task title"
              maxLength={120}
              required
            />

            <label>Description</label>
            <textarea
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              placeholder="Add some details..."
              maxLength={1000}
              rows={3}
            />

            <label>Subject</label>
            <select
              value={form.subject}
              onChange={(event) => setForm({ ...form, subject: event.target.value })}
            >
              <option value="General">General</option>
              {subjects.map((subject) => (
                <option key={subject._id} value={subject.name}>{subject.name}</option>
              ))}
            </select>

            <label>Due date</label>
            <input
              type="date"
              value={form.dueDate}
              onChange={(event) => setForm({ ...form, dueDate: event.target.value })}
              required
            />

            <div className="form-grid">
              <div>
                <label>Priority</label>
                <select
                  value={form.priority}
                  onChange={(event) => setForm({ ...form, priority: event.target.value })}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div>
                <label>Status</label>
                <select
                  value={form.status}
                  onChange={(event) => setForm({ ...form, status: event.target.value })}
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button className="primary-button" disabled={saving}>
                {saving ? "Saving..." : editingId ? "Save changes" : "Create task"}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="task-list">
        {loading ? (
          <div className="empty-state">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <CalendarDays size={27} />
            <h3>No tasks found</h3>
            <p>{archived ? "You have no archived tasks." : "Create a task or adjust your filters."}</p>
            {!archived && (
              <button className="primary-button" onClick={openCreate}>
                <Plus size={17} /> Create your first task
              </button>
            )}
          </div>
        ) : (
          tasks.map((task) => (
            <article className="task-row" key={task._id}>
              <div className="task-main">
                <div className="task-title-line">
                  <h3>{task.title}</h3>
                  <span className={`priority priority-${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </div>
                <p>{task.description || "No description provided."}</p>
                <div className="task-meta">
                  <span>{task.subject || "General"}</span>
                  <span><CalendarDays size={14} /> {formatDate(task.dueDate)}</span>
                  {isOverdue(task) && <span className="overdue-label">Overdue</span>}
                </div>
              </div>

              <div className="task-controls">
                {!archived && (
                  <select
                    className={`status-select status-${task.status.toLowerCase().replace(" ", "-")}`}
                    value={task.status}
                    onChange={(event) => updateTask(task, { status: event.target.value })}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                )}

                <button className="icon-button" title="Edit task" onClick={() => openEdit(task)}>
                  <Pencil size={17} />
                </button>

                <button
                  className="icon-button"
                  title={archived ? "Restore task" : "Archive task"}
                  onClick={() => updateTask(task, { archived: !archived })}
                >
                  {archived ? <ArchiveRestore size={17} /> : <Archive size={17} />}
                </button>

                <button className="icon-button delete-icon" title="Delete task" onClick={() => handleDelete(task._id)}>
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

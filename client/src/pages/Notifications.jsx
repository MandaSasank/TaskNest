
import { useEffect, useState } from "react";
import { Bell, CalendarClock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Notifications() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState([]);

  useEffect(() => {
    api.get("/tasks")
      .then((response) => setTasks(response.data.tasks.filter((task) => !task.archived)))
      .catch((err) => setError(err.response?.data?.message || "Unable to load reminders."));
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = tasks.filter((task) => {
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    const difference = Math.ceil((due - today) / 86400000);
    return task.status !== "Completed" && difference >= 0 && difference <= 7;
  }).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  const overdue = tasks.filter((task) => {
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);
    return task.status !== "Completed" && due < today;
  }).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

  const completed = tasks.filter((task) => task.status === "Completed");

  const formatDate = (date) => new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <span className="eyebrow">DEADLINE REMINDERS</span>
          <h1>Notifications</h1>
          <p>Stay informed about upcoming and missed deadlines.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <section className="notification-section">
        <div className="notification-heading">
          <AlertTriangle size={19} />
          <h2>Overdue tasks</h2>
          <strong>{overdue.length}</strong>
        </div>

        {overdue.length === 0 ? (
          <div className="notification-empty">You have no overdue tasks.</div>
        ) : overdue.map((task) => (
          <div className="notification-row overdue-notification" key={task._id}>
            <AlertTriangle size={19} />
            <div>
              <strong>{task.title}</strong>
              <span>Due {formatDate(task.dueDate)} · {task.subject || "General"}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="notification-section">
        <div className="notification-heading">
          <CalendarClock size={19} />
          <h2>Upcoming deadlines</h2>
          <strong>{upcoming.length}</strong>
        </div>

        {upcoming.length === 0 ? (
          <div className="notification-empty">No deadlines in the next seven days.</div>
        ) : upcoming.map((task) => (
          <div className="notification-row" key={task._id}>
            <Bell size={19} />
            <div>
              <strong>{task.title}</strong>
              <span>Due {formatDate(task.dueDate)} · {task.subject || "General"}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="notification-section">
        <div className="notification-heading">
          <CheckCircle2 size={19} />
          <h2>Completed tasks</h2>
          <strong>{completed.length}</strong>
        </div>
        <div className="notification-empty">
          {completed.length} tasks completed. Keep up the good work.
        </div>
      </section>

      <Link to="/tasks" className="text-link">Manage all tasks</Link>
    </div>
  );
}

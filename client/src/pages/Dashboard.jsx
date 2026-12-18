
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardList, Clock3, CheckCircle2, CirclePlus, ArrowRight, CalendarDays } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [statsResponse, tasksResponse] = await Promise.all([
          api.get("/tasks/stats"),
          api.get("/tasks", { params: { sort: "deadline" } }),
        ]);

        setStats(statsResponse.data.stats);
        setTasks(tasksResponse.data.tasks.slice(0, 5));
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  if (loading) {
    return <div className="loading-screen">Loading your dashboard...</div>;
  }

  return (
    <div className="page-container">
      <div className="welcome-section">
        <div>
          <span className="eyebrow">YOUR ACADEMIC WORKSPACE</span>
          <h1>Hello, {user?.name?.split(" ")[0]}.</h1>
          <p>Here's an overview of your academic progress.</p>
        </div>
        <Link to="/tasks" className="primary-button">
          <CirclePlus size={18} /> Add a task
        </Link>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon stat-blue"><ClipboardList size={21} /></div>
          <span>Total tasks</span>
          <strong>{stats.total}</strong>
          <small>All your assignments</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-orange"><Clock3 size={21} /></div>
          <span>Pending</span>
          <strong>{stats.pending}</strong>
          <small>Waiting to be started</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-purple"><Clock3 size={21} /></div>
          <span>In progress</span>
          <strong>{stats.inProgress}</strong>
          <small>Currently working on</small>
        </div>

        <div className="stat-card">
          <div className="stat-icon stat-green"><CheckCircle2 size={21} /></div>
          <span>Completed</span>
          <strong>{stats.completed}</strong>
          <small>Successfully finished</small>
        </div>
      </div>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Upcoming tasks</h2>
            <p>Keep an eye on your next deadlines.</p>
          </div>
          <Link to="/tasks" className="text-link">
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="dashboard-task-list">
          {tasks.length === 0 ? (
            <div className="empty-state compact-empty">
              <CalendarDays size={27} />
              <h3>Your workspace is clear</h3>
              <p>Add your first assignment to get started.</p>
              <Link to="/tasks" className="primary-button">Create a task</Link>
            </div>
          ) : (
            tasks.map((task) => (
              <div className="dashboard-task" key={task._id}>
                <div className="dashboard-task-info">
                  <h3>{task.title}</h3>
                  <span>{task.subject || "General"}</span>
                </div>
                <span className={`priority priority-${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
                <span className="dashboard-date">
                  <CalendarDays size={15} /> {formatDate(task.dueDate)}
                </span>
                <span className={`status-text status-text-${task.status.toLowerCase().replace(" ", "-")}`}>
                  {task.status}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

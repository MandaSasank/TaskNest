
import { useEffect, useState } from "react";
import { CheckCircle2, Clock3, TrendingUp, Target } from "lucide-react";
import api from "../services/api";

export default function Analytics() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
    overdue: 0,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/tasks"), api.get("/tasks/stats")])
      .then(([taskResponse, statsResponse]) => {
        setTasks(taskResponse.data.tasks.filter((task) => !task.archived));
        setStats(statsResponse.data.stats);
      })
      .catch((err) => setError(err.response?.data?.message || "Unable to load analytics."));
  }, []);

  const completion = stats.total
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  const weekly = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const count = tasks.filter((task) => {
      const updated = new Date(task.updatedAt);
      return task.status === "Completed" && updated >= start && updated <= end;
    }).length;

    return {
      label: date.toLocaleDateString("en-IN", { weekday: "short" }),
      count,
    };
  });

  const maxWeekly = Math.max(1, ...weekly.map((day) => day.count));

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <span className="eyebrow">YOUR PERFORMANCE</span>
          <h1>Analytics</h1>
          <p>Understand your academic progress and productivity.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon stat-blue"><Target size={21} /></div>
          <span>Total tasks</span>
          <strong>{stats.total}</strong>
          <small>Active tasks</small>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-green"><CheckCircle2 size={21} /></div>
          <span>Completed</span>
          <strong>{stats.completed}</strong>
          <small>Successfully finished</small>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-orange"><Clock3 size={21} /></div>
          <span>Pending</span>
          <strong>{stats.pending}</strong>
          <small>Waiting to be started</small>
        </div>
        <div className="stat-card">
          <div className="stat-icon stat-purple"><TrendingUp size={21} /></div>
          <span>Completion rate</span>
          <strong>{completion}%</strong>
          <small>Tasks completed</small>
        </div>
      </div>

      <section className="analytics-panel">
        <div className="section-heading">
          <div>
            <h2>Task completion</h2>
            <p>Current status distribution.</p>
          </div>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${completion}%` }} />
        </div>
        <div className="progress-caption">
          <strong>{completion}% completed</strong>
          <span>{stats.completed} of {stats.total} tasks</span>
        </div>

        <div className="analytics-breakdown">
          <div><span className="legend-dot completed-dot" />Completed <strong>{stats.completed}</strong></div>
          <div><span className="legend-dot pending-dot" />Pending <strong>{stats.pending}</strong></div>
          <div><span className="legend-dot progress-dot" />In progress <strong>{stats.inProgress}</strong></div>
          <div><span className="legend-dot overdue-dot" />Overdue <strong>{stats.overdue || 0}</strong></div>
        </div>
      </section>

      <section className="analytics-panel">
        <div className="section-heading">
          <div>
            <h2>Weekly productivity</h2>
            <p>Tasks marked completed during the last seven days.</p>
          </div>
        </div>

        <div className="weekly-chart">
          {weekly.map((day) => (
            <div className="weekly-column" key={day.label}>
              <strong>{day.count}</strong>
              <div className="weekly-bar-track">
                <div
                  className="weekly-bar"
                  style={{ height: `${Math.max(5, (day.count / maxWeekly) * 100)}%` }}
                />
              </div>
              <span>{day.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

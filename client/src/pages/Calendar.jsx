
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import api from "../services/api";

export default function Calendar() {
  const [tasks, setTasks] = useState([]);
  const [current, setCurrent] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/tasks")
      .then((response) => setTasks(response.data.tasks))
      .catch((err) => setError(err.response?.data?.message || "Unable to load calendar."));
  }, []);

  const year = current.getFullYear();
  const month = current.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = useMemo(
    () => [
      ...Array(firstDay).fill(null),
      ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
    ],
    [firstDay, daysInMonth]
  );

  const dateKey = (date) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  const selectedTasks = tasks.filter(
    (task) => dateKey(task.dueDate) === dateKey(selectedDate) && !task.archived
  );

  const moveMonth = (amount) => {
    setCurrent(new Date(year, month + amount, 1));
  };

  const monthLabel = current.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <span className="eyebrow">DEADLINE PLANNER</span>
          <h1>Calendar</h1>
          <p>Keep track of your assignments and important dates.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <section className="calendar-panel">
        <div className="calendar-toolbar">
          <button className="icon-button" onClick={() => moveMonth(-1)}>
            <ChevronLeft />
          </button>
          <h2>{monthLabel}</h2>
          <button className="icon-button" onClick={() => moveMonth(1)}>
            <ChevronRight />
          </button>
          <button className="secondary-button" onClick={() => {
            setCurrent(new Date());
            setSelectedDate(new Date());
          }}>
            Today
          </button>
        </div>

        <div className="calendar-grid">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div className="calendar-weekday" key={day}>{day}</div>
          ))}

          {days.map((day, index) => {
            if (!day) return <div className="calendar-day blank" key={`blank-${index}`} />;

            const date = new Date(year, month, day);
            const key = dateKey(date);
            const dayTasks = tasks.filter(
              (task) => dateKey(task.dueDate) === key && !task.archived
            );
            const isSelected = dateKey(selectedDate) === key;
            const isToday = dateKey(new Date()) === key;

            return (
              <button
                className={`calendar-day ${isSelected ? "selected" : ""} ${isToday ? "today" : ""}`}
                key={key}
                onClick={() => setSelectedDate(date)}
              >
                <span>{day}</span>
                {dayTasks.length > 0 && (
                  <span className="calendar-dot">
                    {dayTasks.length} {dayTasks.length === 1 ? "task" : "tasks"}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="dashboard-section calendar-agenda">
        <div className="section-heading">
          <div>
            <h2>{selectedDate.toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}</h2>
            <p>Tasks scheduled for this date.</p>
          </div>
        </div>

        {selectedTasks.length === 0 ? (
          <div className="empty-state compact-empty">
            <CalendarDays size={27} />
            <h3>No deadlines on this date</h3>
            <p>Select another day or add a task.</p>
          </div>
        ) : (
          selectedTasks.map((task) => (
            <div className="dashboard-task" key={task._id}>
              <div className="dashboard-task-info">
                <h3>{task.title}</h3>
                <span>{task.subject || "General"}</span>
              </div>
              <span className={`priority priority-${task.priority.toLowerCase()}`}>
                {task.priority}
              </span>
              <span className={`status-text status-text-${task.status.toLowerCase().replace(" ", "-")}`}>
                {task.status}
              </span>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

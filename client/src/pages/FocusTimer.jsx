
import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Timer } from "lucide-react";

const modes = [
  { name: "Focus", minutes: 25 },
  { name: "Short Break", minutes: 5 },
  { name: "Long Break", minutes: 15 },
];

export default function FocusTimer() {
  const [mode, setMode] = useState(modes[0]);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(
    () => Number(localStorage.getItem("tasknest_focus_sessions") || 0)
  );

  useEffect(() => {
    if (!running) return undefined;

    const timer = setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          clearInterval(timer);
          setRunning(false);

          if (mode.name === "Focus") {
            setSessions((previous) => {
              const next = previous + 1;
              localStorage.setItem("tasknest_focus_sessions", String(next));
              return next;
            });
          }

          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [running, mode]);

  const selectMode = (selected) => {
    setRunning(false);
    setMode(selected);
    setSeconds(selected.minutes * 60);
  };

  const reset = () => {
    setRunning(false);
    setSeconds(mode.minutes * 60);
  };

  const displayTime = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const progress = 100 - (seconds / (mode.minutes * 60)) * 100;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <span className="eyebrow">STAY PRODUCTIVE</span>
          <h1>Focus Timer</h1>
          <p>Work in focused sessions and take regular breaks.</p>
        </div>
      </div>

      <section className="focus-panel">
        <div className="focus-modes">
          {modes.map((item) => (
            <button
              key={item.name}
              className={`focus-mode ${mode.name === item.name ? "active" : ""}`}
              onClick={() => selectMode(item)}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div className="timer-circle" style={{ "--progress": `${progress}%` }}>
          <div className="timer-inner">
            <Timer size={22} />
            <strong>{displayTime}</strong>
            <span>{mode.name} session</span>
          </div>
        </div>

        <div className="timer-actions">
          <button className="primary-button" onClick={() => setRunning(!running)} disabled={seconds === 0}>
            {running ? <Pause size={18} /> : <Play size={18} />}
            {running ? "Pause" : "Start"}
          </button>
          <button className="secondary-button" onClick={reset}>
            <RotateCcw size={17} /> Reset
          </button>
        </div>

        {seconds === 0 && (
          <p className="timer-complete">Session complete. Great work!</p>
        )}
      </section>

      <section className="focus-summary">
        <span>Completed focus sessions</span>
        <strong>{sessions}</strong>
        <p>Each completed focus session is counted here.</p>
      </section>
    </div>
  );
}

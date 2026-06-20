import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [isRunning, setIsRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [darkMode, setDarkMode] = useState(true);
  const [logs, setLogs] = useState([]);

  const sessions = [
    { day: "Mon", hours: 7.5 },
    { day: "Tue", hours: 6.2 },
    { day: "Wed", hours: 8.1 },
    { day: "Thu", hours: 5.8 },
    { day: "Fri", hours: 7.9 },
  ];

  const handleClockIn = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/time/clockin"
      );

      alert(response.data.message);
      setIsRunning(true);
      fetchLogs();
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          error.message ||
          "Clock In Failed"
      );
    }
  };

  const handleClockOut = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/time/clockout"
      );

      alert(
        `Worked ${response.data.totalHours} Hours`
      );

      setIsRunning(false);
      fetchLogs();
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          error.message ||
          "Clock Out Failed"
      );
    }
  };

  const fetchLogs = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/time/logs"
      );

      setLogs(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  useEffect(() => {
    document.body.className = darkMode
      ? "dark"
      : "light";
  }, [darkMode]);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = () => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor(
      (seconds % 3600) / 60
    );
    const secs = seconds % 60;

    return `${String(hrs).padStart(
      2,
      "0"
    )}:${String(mins).padStart(
      2,
      "0"
    )}:${String(secs).padStart(
      2,
      "0"
    )}`;
  };

  return (
    <div className="dashboard">
      <header className="header">
        <h1>⏱ TimeTracker Elite</h1>

        <p className="tagline">
          Transform Time Into Achievement ✨
        </p>

        <button
          className="theme-btn"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode
            ? "☀ Light Mode"
            : "🌙 Dark Mode"}
        </button>
      </header>

      <div className="stats-container">
        <div className="stat-card">
          <h3>Today's Hours</h3>
          <h2>7.8h</h2>
        </div>

        <div className="stat-card">
          <h3>Productivity</h3>
          <h2>92%</h2>
        </div>

        <div className="stat-card">
          <h3>Sessions</h3>
          <h2>{logs.length}</h2>
        </div>
      </div>

      <div className="timer-card">
        <h2>Live Timer</h2>

        <div className="timer-display">
          {formatTime()}
        </div>

        <div className="button-group">
          <button
            className="start-btn"
            onClick={handleClockIn}
          >
            Start
          </button>

          <button
            className="stop-btn"
            onClick={handleClockOut}
          >
            Stop
          </button>
        </div>
      </div>

      <div className="timeline-section">
        <h2>Weekly Timeline</h2>

        {sessions.map((item, index) => (
          <div
            className="timeline-row"
            key={index}
          >
            <span>{item.day}</span>

            <div className="timeline-bar">
              <div
                className="timeline-fill"
                style={{
                  width: `${(item.hours / 10) * 100}%`,
                }}
              />
            </div>

            <span>{item.hours}h</span>
          </div>
        ))}
      </div>

      <div className="activity-card">
        <h2>Time Log History</h2>

        {logs.length === 0 ? (
          <div className="activity-item">
            No sessions recorded yet
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log._id}
              className="activity-item"
            >
              <p>
                🕒 Clock In:{" "}
                {new Date(
                  log.clockIn
                ).toLocaleTimeString()}
              </p>

              <p>
                🛑 Clock Out:{" "}
                {log.clockOut
                  ? new Date(
                      log.clockOut
                    ).toLocaleTimeString()
                  : "Active"}
              </p>

              <p>
                ⏱ Total Hours:{" "}
                {log.totalHours}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
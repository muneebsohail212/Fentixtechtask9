import { useState, useEffect, useMemo } from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";
import FilterBar from "./components/FilterBar.jsx";
import "./App.css";

const STORAGE_KEY = "ledger.tasks.v1";

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function todayLabel() {
  return new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState("all"); // all | active | completed

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTask = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const editTask = (id, newText) => {
    const trimmed = newText.trim();
    if (!trimmed) {
      deleteTask(id);
      return;
    }
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t))
    );
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  const visibleTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const remaining = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.length - remaining;

  return (
    <div className="page">
      <div className="sheet">
        <header className="sheet-head">
          <span className="eyebrow">{todayLabel()}</span>
          <h1>The Ledger</h1>
          <p className="sub">Keep a running account of what needs doing.</p>
        </header>

        <TaskForm onAdd={addTask} />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
          remaining={remaining}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />

        <TaskList
          tasks={visibleTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
          isEmptyOverall={tasks.length === 0}
        />

        <footer className="sheet-foot">
          <span>
            {remaining} open · {completedCount} closed
          </span>
        </footer>
      </div>
    </div>
  );
}

import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) {
      setError(true);
      return;
    }
    onAdd(value);
    setValue("");
    setError(false);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <span className="form-mark">＋</span>
      <input
        type="text"
        className={`task-input ${error ? "task-input--error" : ""}`}
        placeholder="Write the next entry…"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (error) setError(false);
        }}
        aria-label="New task"
        aria-invalid={error}
      />
      <button type="submit" className="btn-add">
        Add
      </button>
      {error && <span className="form-error">An entry can't be blank.</span>}
    </form>
  );
}

import { useState, useRef, useEffect } from "react";

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const commitEdit = () => {
    onEdit(task.id, draft);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setDraft(task.text);
    setIsEditing(false);
  };

  return (
    <li className={`task-row ${task.completed ? "task-row--done" : ""}`}>
      <button
        className={`checkmark ${task.completed ? "checkmark--done" : ""}`}
        onClick={() => onToggle(task.id)}
        aria-pressed={task.completed}
        aria-label={
          task.completed ? "Mark task as pending" : "Mark task as completed"
        }
      >
        <svg viewBox="0 0 24 24" className="checkmark-svg">
          <circle cx="12" cy="12" r="9.5" className="checkmark-ring" />
          <polyline points="7,12.5 10.3,16 17,8" className="checkmark-tick" />
        </svg>
      </button>

      {isEditing ? (
        <input
          ref={inputRef}
          className="task-edit-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={(e) => {
            if (e.key === "Enter") commitEdit();
            if (e.key === "Escape") cancelEdit();
          }}
        />
      ) : (
        <span
          className="task-text"
          onDoubleClick={() => setIsEditing(true)}
          title="Double-click to edit"
        >
          {task.text}
        </span>
      )}

      <button
        className="btn-delete"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        Delete
      </button>
    </li>
  );
}

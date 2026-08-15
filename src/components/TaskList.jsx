import TaskItem from "./TaskItem.jsx";

export default function TaskList({
  tasks,
  onToggle,
  onDelete,
  onEdit,
  isEmptyOverall,
}) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        {isEmptyOverall ? (
          <>
            <p className="empty-title">The page is blank.</p>
            <p className="empty-sub">Add your first entry above to begin.</p>
          </>
        ) : (
          <>
            <p className="empty-title">Nothing here.</p>
            <p className="empty-sub">Try a different filter.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

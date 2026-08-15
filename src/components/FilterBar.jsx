const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Pending" },
  { key: "completed", label: "Completed" },
];

export default function FilterBar({
  filter,
  setFilter,
  remaining,
  completedCount,
  onClearCompleted,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            className={`filter-tab ${filter === f.key ? "filter-tab--active" : ""}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className="btn-clear" onClick={onClearCompleted}>
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}

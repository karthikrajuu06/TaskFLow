import { AlertCircle, ClipboardList, Loader2, Plus } from 'lucide-react';
import TaskCard from './TaskCard';

export default function TaskList({
  tasks,
  loading,
  error,
  hasActiveFilters,
  onEdit,
  onDelete,
  onCreateNew,
  onClearFilters,
  onRetry,
}) {
  if (loading) {
    return (
      <div className="state-box" role="status" aria-live="polite">
        <Loader2 size={32} className="spin text-primary" />
        <p className="state-title">Loading tasks...</p>
        <p className="state-subtitle">Fetching your workspace data from MongoDB Atlas.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-box state-box-error" role="alert">
        <AlertCircle size={32} className="text-danger" />
        <p className="state-title">Could not load tasks</p>
        <p className="state-subtitle">{error}</p>
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          Try Again
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="state-box">
        <ClipboardList size={36} className="text-muted" />
        <p className="state-title">
          {hasActiveFilters ? 'No matching tasks found' : 'No tasks yet'}
        </p>
        <p className="state-subtitle">
          {hasActiveFilters
            ? 'Try adjusting your search or clearing the active filters.'
            : 'Create your first task to start organizing your day.'}
        </p>
        {hasActiveFilters ? (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClearFilters}
          >
            Clear Filters
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={onCreateNew}
          >
            <Plus size={17} />
            <span>Create Task</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <section className="task-grid" aria-label="Task list">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}

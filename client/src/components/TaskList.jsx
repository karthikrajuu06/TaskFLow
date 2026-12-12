import {
  AlertCircle,
  ClipboardList,
  Loader2,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import TaskCard from './TaskCard';

function formatShortDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const PRIORITY_CLASS = {
  Low: 'badge-priority-low',
  Medium: 'badge-priority-medium',
  High: 'badge-priority-high',
};

const STATUS_CLASS = {
  Pending: 'badge-status-pending',
  'In Progress': 'badge-status-progress',
  Completed: 'badge-status-completed',
};

export default function TaskList({
  tasks,
  loading,
  error,
  hasActiveFilters,
  viewMode,
  onEdit,
  onDelete,
  onCycleStatus,
  onCreateNew,
  onClearFilters,
  onRetry,
}) {
  if (loading) {
    return (
      <div className="state-box" role="status" aria-live="polite">
        <Loader2 size={32} className="spin text-primary" />
        <p className="state-title">Loading tasks...</p>
        <p className="state-subtitle">
          Syncing your workspace with MongoDB Atlas.
        </p>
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
          {hasActiveFilters ? 'No matching tasks found' : 'Your workspace is clear'}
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

  if (viewMode === 'table') {
    return (
      <section className="table-wrap" aria-label="Task table">
        <table className="task-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Due Date</th>
              <th>Created</th>
              <th className="th-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task._id}>
                <td>
                  <div className="table-task-title">{task.title}</div>
                  {task.description && (
                    <div className="table-task-desc">{task.description}</div>
                  )}
                </td>
                <td>
                  <span className={`badge ${PRIORITY_CLASS[task.priority] || ''}`}>
                    {task.priority}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className={`badge badge-interactive ${STATUS_CLASS[task.status] || ''}`}
                    onClick={() => onCycleStatus(task)}
                    title="Click to cycle status"
                  >
                    <RefreshCw size={11} aria-hidden="true" />
                    <span>{task.status}</span>
                  </button>
                </td>
                <td className="td-muted">{formatShortDate(task.dueDate)}</td>
                <td className="td-muted">{formatShortDate(task.createdAt)}</td>
                <td className="td-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onEdit(task)}
                    aria-label={`Edit task ${task.title}`}
                    title="Edit task"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn icon-btn-danger"
                    onClick={() => onDelete(task)}
                    aria-label={`Delete task ${task.title}`}
                    title="Delete task"
                  >
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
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
          onCycleStatus={onCycleStatus}
        />
      ))}
    </section>
  );
}

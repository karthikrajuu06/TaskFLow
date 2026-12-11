import { Calendar, Clock, Pencil, Trash2 } from 'lucide-react';

function formatDate(dateString) {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function isOverdue(dueDate, status) {
  if (!dueDate || status === 'Completed') return false;
  const due = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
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

export default function TaskCard({ task, onEdit, onDelete }) {
  const formattedDue = formatDate(task.dueDate);
  const formattedCreated = formatDate(task.createdAt);
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <article className="task-card">
      <div className="task-card-top">
        <div className="task-badges">
          <span className={`badge ${PRIORITY_CLASS[task.priority] || ''}`}>
            {task.priority}
          </span>
          <span className={`badge ${STATUS_CLASS[task.status] || ''}`}>
            {task.status}
          </span>
        </div>
        <div className="task-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => onEdit(task)}
            aria-label={`Edit task ${task.title}`}
            title="Edit task"
          >
            <Pencil size={16} />
          </button>
          <button
            type="button"
            className="icon-btn icon-btn-danger"
            onClick={() => onDelete(task)}
            aria-label={`Delete task ${task.title}`}
            title="Delete task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description ? (
        <p className="task-description">{task.description}</p>
      ) : (
        <p className="task-description task-description-empty">
          No description provided.
        </p>
      )}

      <div className="task-meta">
        <span className={`task-meta-item ${overdue ? 'text-danger' : ''}`}>
          <Calendar size={14} aria-hidden="true" />
          <span>
            {formattedDue
              ? overdue
                ? `Overdue: ${formattedDue}`
                : `Due: ${formattedDue}`
              : 'No due date'}
          </span>
        </span>
        {formattedCreated && (
          <span className="task-meta-item">
            <Clock size={14} aria-hidden="true" />
            <span>Created {formattedCreated}</span>
          </span>
        )}
      </div>
    </article>
  );
}

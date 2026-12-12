import { CheckCircle2, Clock, Layers, ListTodo, Loader2, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'All Tasks', status: '', icon: Layers },
  { label: 'Pending', status: 'Pending', icon: Clock },
  { label: 'In Progress', status: 'In Progress', icon: Loader2 },
  { label: 'Completed', status: 'Completed', icon: CheckCircle2 },
];

export default function Sidebar({
  activeStatus,
  onSelectStatus,
  stats,
  isOpen,
  onClose,
}) {
  const counts = {
    '': stats.total,
    Pending: stats.pending,
    'In Progress': stats.inProgress,
    Completed: stats.completed,
  };

  const completionPct =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-icon">
              <ListTodo size={20} />
            </div>
            <div>
              <span className="brand-name">TaskFlow</span>
              <span className="brand-tag">Studio Workspace</span>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="progress-widget" aria-label="Completion progress">
          <div className="progress-widget-top">
            <span className="progress-label">Completion Rate</span>
            <span className="progress-pct">{completionPct}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <p className="progress-caption">
            {stats.completed} of {stats.total} tasks completed
          </p>
        </div>

        <nav className="sidebar-nav">
          <p className="nav-section-label">Task Views</p>
          {NAV_ITEMS.map(({ label, status, icon: Icon }) => {
            const isActive = activeStatus === status;
            return (
              <button
                key={label}
                type="button"
                className={`nav-item ${isActive ? 'nav-item-active' : ''}`}
                onClick={() => {
                  onSelectStatus(status);
                  onClose();
                }}
              >
                <span className="nav-item-left">
                  <Icon size={17} />
                  <span>{label}</span>
                </span>
                <span className="nav-count">{counts[status] ?? 0}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <span className="status-dot" aria-hidden="true" />
          <div>
            <p className="sidebar-footer-title">MongoDB Atlas</p>
            <p className="sidebar-footer-sub">Connected · TaskFlow v1.0</p>
          </div>
        </div>
      </aside>
    </>
  );
}

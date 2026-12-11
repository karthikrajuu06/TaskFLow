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
              <span className="brand-tag">Workspace</span>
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

        <nav className="sidebar-nav">
          <p className="nav-section-label">Views</p>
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
          <p className="sidebar-footer-title">TaskFlow v1.0</p>
          <p className="sidebar-footer-sub">MERN Stack Assessment</p>
        </div>
      </aside>
    </>
  );
}

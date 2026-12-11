import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({ isOpen, task, onClose, onConfirm }) {
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !deleting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, deleting, onClose]);

  if (!isOpen || !task) return null;

  const handleConfirm = async () => {
    setDeleting(true);
    try {
      await onConfirm(task._id);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !deleting) onClose();
      }}
    >
      <div className="modal-card modal-card-sm">
        <div className="modal-header">
          <div className="confirm-title-wrap">
            <div className="confirm-icon" aria-hidden="true">
              <AlertTriangle size={20} />
            </div>
            <h2 id="confirm-modal-title" className="modal-title">
              Delete Task
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            disabled={deleting}
            aria-label="Close confirmation dialog"
          >
            <X size={20} />
          </button>
        </div>

        <p className="confirm-body">
          Are you sure you want to delete <strong>&ldquo;{task.title}&rdquo;</strong>?
          This action cannot be undone.
        </p>

        <div className="modal-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={deleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleConfirm}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete Task'}
          </button>
        </div>
      </div>
    </div>
  );
}

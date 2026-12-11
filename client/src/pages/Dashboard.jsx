import { useState } from 'react';
import { Menu, Plus } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import FilterBar from '../components/FilterBar';
import Sidebar from '../components/Sidebar';
import StatsCards from '../components/StatsCards';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';
import { useTasks } from '../hooks/useTasks';

export default function Dashboard({ onNotify }) {
  const {
    tasks,
    stats,
    filters,
    loading,
    error,
    hasActiveFilters,
    updateFilter,
    clearFilters,
    createTask,
    updateTask,
    deleteTask,
    refetch,
  } = useTasks();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const openCreateModal = () => {
    setEditingTask(null);
    setTaskModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setTaskModalOpen(true);
  };

  const handleSaveTask = async (payload) => {
    if (editingTask) {
      await updateTask(editingTask._id, payload);
      onNotify('Task updated successfully.', 'success');
    } else {
      await createTask(payload);
      onNotify('Task created successfully.', 'success');
    }
  };

  const handleConfirmDelete = async (taskId) => {
    try {
      await deleteTask(taskId);
      onNotify('Task deleted successfully.', 'success');
    } catch (err) {
      onNotify(err.message || 'Failed to delete task.', 'error');
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        activeStatus={filters.status}
        onSelectStatus={(status) => updateFilter('status', status)}
        stats={stats}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>
            <div>
              <h1 className="page-title">Task Dashboard</h1>
              <p className="page-subtitle">
                Organize priorities, track progress, and hit your deadlines.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={openCreateModal}
          >
            <Plus size={18} />
            <span>New Task</span>
          </button>
        </header>

        <main className="main-content">
          <StatsCards stats={stats} />

          <FilterBar
            filters={filters}
            hasActiveFilters={hasActiveFilters}
            onFilterChange={updateFilter}
            onClearFilters={clearFilters}
          />

          <TaskList
            tasks={tasks}
            loading={loading}
            error={error}
            hasActiveFilters={hasActiveFilters}
            onEdit={openEditModal}
            onDelete={(task) => setDeletingTask(task)}
            onCreateNew={openCreateModal}
            onClearFilters={clearFilters}
            onRetry={refetch}
          />
        </main>
      </div>

      {taskModalOpen && (
        <TaskModal
          key={editingTask?._id || 'new'}
          isOpen={taskModalOpen}
          task={editingTask}
          onClose={() => setTaskModalOpen(false)}
          onSubmit={handleSaveTask}
        />
      )}

      <ConfirmModal
        isOpen={Boolean(deletingTask)}
        task={deletingTask}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

import { useState } from 'react';
import { LayoutGrid, List, Menu, Plus } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import FilterBar from '../components/FilterBar';
import Sidebar from '../components/Sidebar';
import StatsCards from '../components/StatsCards';
import TaskList from '../components/TaskList';
import TaskModal from '../components/TaskModal';
import { useTasks } from '../hooks/useTasks';

const NEXT_STATUS = {
  Pending: 'In Progress',
  'In Progress': 'Completed',
  Completed: 'Pending',
};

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
  const [viewMode, setViewMode] = useState('grid');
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

  const handleCycleStatus = async (task) => {
    const nextStatus = NEXT_STATUS[task.status] || 'Pending';
    try {
      await updateTask(task._id, { status: nextStatus });
      onNotify(`Moved "${task.title}" to ${nextStatus}.`, 'success');
    } catch (err) {
      onNotify(err.message || 'Failed to update status.', 'error');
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
              <h1 className="page-title">TaskFlow Studio</h1>
              <p className="page-subtitle">
                Prioritize work, cycle statuses in one click, and stay on schedule.
              </p>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="view-toggle" role="group" aria-label="Layout view">
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'grid' ? 'view-toggle-active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Card view"
                title="Card view"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === 'table' ? 'view-toggle-active' : ''}`}
                onClick={() => setViewMode('table')}
                aria-label="Table view"
                title="Table view"
              >
                <List size={16} />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={openCreateModal}
            >
              <Plus size={18} />
              <span>New Task</span>
            </button>
          </div>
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
            viewMode={viewMode}
            onEdit={openEditModal}
            onDelete={(task) => setDeletingTask(task)}
            onCycleStatus={handleCycleStatus}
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

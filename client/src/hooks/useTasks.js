import { useCallback, useEffect, useState } from 'react';
import { taskService } from '../services/taskService';

const DEFAULT_FILTERS = {
  search: '',
  status: '',
  priority: '',
  sortBy: 'createdAt',
  order: 'desc',
};

const DEFAULT_STATS = {
  total: 0,
  pending: 0,
  inProgress: 0,
  completed: 0,
};

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(DEFAULT_STATS);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasksAndStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [taskList, taskStats] = await Promise.all([
        taskService.getTasks(filters),
        taskService.getTaskStats(),
      ]);
      setTasks(taskList);
      setStats(taskStats);
    } catch (err) {
      setError(err.message || 'Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    let active = true;
    Promise.all([
      taskService.getTasks(filters),
      taskService.getTaskStats(),
    ])
      .then(([taskList, taskStats]) => {
        if (!active) return;
        setTasks(taskList);
        setStats(taskStats);
        setError('');
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Failed to load tasks.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filters]);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const createTask = useCallback(
    async (payload) => {
      const created = await taskService.createTask(payload);
      await fetchTasksAndStats();
      return created;
    },
    [fetchTasksAndStats]
  );

  const updateTask = useCallback(
    async (id, payload) => {
      const updated = await taskService.updateTask(id, payload);
      await fetchTasksAndStats();
      return updated;
    },
    [fetchTasksAndStats]
  );

  const deleteTask = useCallback(
    async (id) => {
      await taskService.deleteTask(id);
      await fetchTasksAndStats();
    },
    [fetchTasksAndStats]
  );

  const hasActiveFilters = Boolean(
    filters.search.trim() ||
      filters.status ||
      filters.priority ||
      filters.sortBy !== DEFAULT_FILTERS.sortBy ||
      filters.order !== DEFAULT_FILTERS.order
  );

  return {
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
    refetch: fetchTasksAndStats,
  };
}

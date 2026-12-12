import Task, { TASK_PRIORITIES, TASK_STATUSES } from '../models/Task.js';
import { AppError } from '../utils/AppError.js';

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * GET /api/tasks
 * Supports optional query params: search, status, priority, sortBy, order.
 */
export async function getTasks(req, res) {
  const { search, status, priority, sortBy = 'createdAt', order } = req.query;

  const filter = {};

  if (typeof search === 'string' && search.trim()) {
    filter.title = { $regex: escapeRegExp(search.trim()), $options: 'i' };
  }

  if (typeof status === 'string' && TASK_STATUSES.includes(status)) {
    filter.status = status;
  }

  if (typeof priority === 'string' && TASK_PRIORITIES.includes(priority)) {
    filter.priority = priority;
  }

  const allowedSortFields = ['createdAt', 'dueDate'];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
  const defaultOrder = sortField === 'dueDate' ? 1 : -1;
  const sortDirection =
    order === 'asc' ? 1 : order === 'desc' ? -1 : defaultOrder;

  const sortOptions = { [sortField]: sortDirection };
  if (sortField !== 'createdAt') {
    sortOptions.createdAt = -1;
  }

  const tasks = await Task.find(filter).sort(sortOptions).lean();

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
}

/**
 * GET /api/tasks/stats
 * Aggregates task counts by status in a single database query.
 */
export async function getTaskStats(_req, res) {
  const grouped = await Task.aggregate([
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
      },
    },
  ]);

  const countsByStatus = grouped.reduce((acc, item) => {
    acc[item._id] = item.count;
    return acc;
  }, {});

  const pending = countsByStatus['Pending'] || 0;
  const inProgress = countsByStatus['In Progress'] || 0;
  const completed = countsByStatus['Completed'] || 0;

  res.status(200).json({
    success: true,
    data: {
      total: pending + inProgress + completed,
      pending,
      inProgress,
      completed,
    },
  });
}

/**
 * GET /api/tasks/:id
 */
export async function getTaskById(req, res) {
  const task = await Task.findById(req.params.id).lean();
  if (!task) {
    throw new AppError('Task not found', 404);
  }

  res.status(200).json({
    success: true,
    data: task,
  });
}

/**
 * POST /api/tasks
 */
export async function createTask(req, res) {
  const task = await Task.create(req.validatedBody);

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    data: task,
  });
}

/**
 * PUT /api/tasks/:id
 */
export async function updateTask(req, res) {
  const task = await Task.findByIdAndUpdate(req.params.id, req.validatedBody, {
    returnDocument: 'after',
    runValidators: true,
  }).lean();

  if (!task) {
    throw new AppError('Task not found', 404);
  }

  res.status(200).json({
    success: true,
    message: 'Task updated successfully',
    data: task,
  });
}

/**
 * DELETE /api/tasks/:id
 */
export async function deleteTask(req, res) {
  const task = await Task.findByIdAndDelete(req.params.id).lean();
  if (!task) {
    throw new AppError('Task not found', 404);
  }

  res.status(200).json({
    success: true,
    message: 'Task deleted successfully',
    data: { id: task._id },
  });
}

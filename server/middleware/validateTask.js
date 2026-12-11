import mongoose from 'mongoose';
import { TASK_PRIORITIES, TASK_STATUSES } from '../models/Task.js';
import { AppError } from '../utils/AppError.js';

/**
 * Validates that `:id` is a valid MongoDB ObjectId before hitting the database.
 */
export function validateObjectId(req, _res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return next(new AppError('Invalid task ID format', 400));
  }
  return next();
}

/**
 * Validates and sanitizes request body fields for creating or updating a task.
 * Only whitelisted fields are copied to `req.validatedBody` to prevent mass assignment.
 */
export function validateTaskPayload({ partial = false } = {}) {
  return (req, _res, next) => {
    const body = req.body ?? {};
    const errors = [];
    const sanitized = {};

    if (!partial || body.title !== undefined) {
      if (typeof body.title !== 'string' || !body.title.trim()) {
        errors.push('Title is required and must be a non-empty string.');
      } else if (body.title.trim().length > 120) {
        errors.push('Title cannot exceed 120 characters.');
      } else {
        sanitized.title = body.title.trim();
      }
    }

    if (body.description !== undefined) {
      if (typeof body.description !== 'string') {
        errors.push('Description must be a string.');
      } else if (body.description.trim().length > 1000) {
        errors.push('Description cannot exceed 1000 characters.');
      } else {
        sanitized.description = body.description.trim();
      }
    }

    if (body.priority !== undefined) {
      if (!TASK_PRIORITIES.includes(body.priority)) {
        errors.push(`Priority must be one of: ${TASK_PRIORITIES.join(', ')}.`);
      } else {
        sanitized.priority = body.priority;
      }
    }

    if (body.status !== undefined) {
      if (!TASK_STATUSES.includes(body.status)) {
        errors.push(`Status must be one of: ${TASK_STATUSES.join(', ')}.`);
      } else {
        sanitized.status = body.status;
      }
    }

    if (body.dueDate !== undefined) {
      if (body.dueDate === null || body.dueDate === '') {
        sanitized.dueDate = null;
      } else {
        const parsed = new Date(body.dueDate);
        if (Number.isNaN(parsed.getTime())) {
          errors.push('Due date must be a valid date.');
        } else {
          sanitized.dueDate = parsed;
        }
      }
    }

    if (partial && Object.keys(sanitized).length === 0 && errors.length === 0) {
      errors.push('At least one valid task field must be provided for update.');
    }

    if (errors.length > 0) {
      return next(new AppError(errors[0], 400, errors));
    }

    req.validatedBody = sanitized;
    return next();
  };
}

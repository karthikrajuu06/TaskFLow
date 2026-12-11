import { Router } from 'express';
import {
  createTask,
  deleteTask,
  getTaskById,
  getTaskStats,
  getTasks,
  updateTask,
} from '../controllers/taskController.js';
import {
  validateObjectId,
  validateTaskPayload,
} from '../middleware/validateTask.js';

const router = Router();

// Register /stats before /:id so "stats" is never treated as an ObjectId
router.get('/stats', getTaskStats);
router.get('/', getTasks);
router.get('/:id', validateObjectId, getTaskById);
router.post('/', validateTaskPayload({ partial: false }), createTask);
router.put(
  '/:id',
  validateObjectId,
  validateTaskPayload({ partial: true }),
  updateTask
);
router.delete('/:id', validateObjectId, deleteTask);

export default router;

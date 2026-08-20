import { Router } from 'express';
import { requireAuth } from '../../core/auth/auth';
import { validateRequest } from '../../middleware/validate';
import {
  routineController,
  taskController,
  eventController,
  birthdayController,
  getDashboardSummary
} from './controllers/productivity.controller';
import {
  createRoutineSchema, updateRoutineSchema,
  createTaskSchema, updateTaskSchema,
  createEventSchema, updateEventSchema,
  createBirthdaySchema, updateBirthdaySchema
} from './validation/productivity.schema';

import { ProductivitySearchProvider } from './services/ProductivitySearchProvider';
import { EntityRegistry } from '../../shared/services/EntityRegistry';

const router = Router();

const productivitySearchProvider = new ProductivitySearchProvider();
EntityRegistry.getInstance().registerSearchProvider('Productivity', productivitySearchProvider);

router.use(requireAuth);

router.get('/analytics', getDashboardSummary);
router.get('/summary', getDashboardSummary);

// Routine
router.get('/routine', routineController.getAll);
router.get('/routine/:id', routineController.getById);
router.post('/routine', validateRequest(createRoutineSchema), routineController.create);
router.put('/routine/:id', validateRequest(updateRoutineSchema), routineController.update);
router.delete('/routine/:id', routineController.delete);

// Tasks
router.get('/tasks', taskController.getAll);
router.get('/tasks/:id', taskController.getById);
router.post('/tasks', validateRequest(createTaskSchema), taskController.create);
router.put('/tasks/:id', validateRequest(updateTaskSchema), taskController.update);
router.delete('/tasks/:id', taskController.delete);

// Events
router.get('/events', eventController.getAll);
router.get('/events/:id', eventController.getById);
router.post('/events', validateRequest(createEventSchema), eventController.create);
router.put('/events/:id', validateRequest(updateEventSchema), eventController.update);
router.delete('/events/:id', eventController.delete);

// Birthdays
router.get('/birthdays', birthdayController.getAll);
router.get('/birthdays/:id', birthdayController.getById);
router.post('/birthdays', validateRequest(createBirthdaySchema), birthdayController.create);
router.put('/birthdays/:id', validateRequest(updateBirthdaySchema), birthdayController.update);
router.delete('/birthdays/:id', birthdayController.delete);

export default router;

import {Router} from 'express'
import { NotificationRepository } from '../domain/repositories/NotificationRepository.js';
import { NotificationService } from '../services/NotificationService.js';
import { NotificationController } from '../controllers/NotificationController.js';

import { requireAuth } from "../middlewares/authMiddleware.js";

import { idParam, upsertNotification } from '../validators/notificationValidators.js';

/**
 * Notification Routes
 *
 * This file defines all HTTP routes for notification operations and handles
 * dependency injection for the Notification module.
 *
 * The route follows MVC layering:
 *   Controller → Service → Repository → Database
 *
 * Routes include:
 *   - GET /notifications               → List all notifications
 *   - GET /notifications/search        → Search notifications
 *   - GET /notifications/:id           → Get a specific notification
 *   - POST /notifications              → Create a new notification
 *   - PUT /notifications/:id           → Update a notification
 *   - DELETE /notifications/:id        → Delete a notification
 */

// Dependency Injection
const repository = new NotificationRepository();
const service = new NotificationService(repository);
const controller = new NotificationController(service);

export const notificationRoutes = Router();

// Protect All Routes
notificationRoutes.use(requireAuth);

// Routes for notifications
notificationRoutes.get("/user", controller.listByUser);
notificationRoutes.get('/', controller.list);
notificationRoutes.get('/search', controller.search);
notificationRoutes.get('/:id', idParam, controller.get);
notificationRoutes.put('/:id', [...idParam, upsertNotification], controller.update);
notificationRoutes.post('/', upsertNotification, controller.create);
notificationRoutes.delete('/:id', idParam, controller.delete);

import { Router } from 'express'
import { GoalRepository } from '../domain/repositories/GoalRepository.js';
import { GoalService } from '../services/GoalService.js';
import { GoalController } from '../controllers/GoalController.js';
import { UserRepository } from "../domain/repositories/UserRepository.js";
import { EmailService } from "../services/EmailService.js";
import { NotificationRepository } from "../domain/repositories/NotificationRepository.js";
import { NotificationService } from "../services/NotificationService.js";
import { requireAuth } from "../middlewares/authMiddleware.js";
import { idParam, upsertGoal } from '../validators/goalValidator.js';

/**
 * Goal Routes
 * -----------
 * Configures all endpoints for goal management.
 *
 * Features:
 *  • Create, update, delete goals
 *  • Fetch goals per user
 *  • Search goals
 *  • Automatically sends email + notification on creation
 */

// Dependency Injection
const goalRepository = new GoalRepository();
const userRepository = new UserRepository();
const emailService = new EmailService();

const notificationRepository = new NotificationRepository();
const notificationService = new NotificationService(notificationRepository);

// Service + Controller
const service = new GoalService(
    goalRepository,
    userRepository,
    emailService,
    notificationService
);
const controller = new GoalController(service);

export const goalRoutes = Router();

// Protect All Routes
goalRoutes.use(requireAuth);

// Routes for goals
goalRoutes.get("/user", controller.listByUser);
goalRoutes.get('/search', controller.search);
goalRoutes.get('/', controller.list);
goalRoutes.get('/:id', idParam, controller.get);
goalRoutes.post('/', upsertGoal, controller.create);
goalRoutes.put('/:id', [...idParam, upsertGoal], controller.update);
goalRoutes.delete('/:id', idParam, controller.delete);


import { Router } from 'express'
import { BudgetRepository } from '../domain/repositories/BudgetRepository.js';
import { BudgetService } from '../services/BudgetService.js';
import { BudgetController } from '../controllers/BudgetController.js';
import { requireAuth } from "../middlewares/authMiddleware.js";
import { idParam, upsertBudget } from '../validators/budgetValidator.js';

/**
 * Budget Routes
 *
 * Handles all endpoints related to budget management.
 * Includes CRUD, search, and user-specific retrieval.
 */

const repository = new BudgetRepository();
const service = new BudgetService(repository);
const controller = new BudgetController(service);

export const budgetRoutes = Router();

// Protect all routes
budgetRoutes.use(requireAuth);

// Routes for budgets
budgetRoutes.get("/user", controller.listByUser);
budgetRoutes.get('/search', controller.search);
budgetRoutes.get('/', controller.list);
budgetRoutes.get('/:id', idParam, controller.get);
budgetRoutes.post('/', upsertBudget, controller.create);
budgetRoutes.put('/:id', [...idParam, upsertBudget], controller.update);
budgetRoutes.delete('/:id', idParam, controller.delete);


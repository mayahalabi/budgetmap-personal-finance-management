import { Router } from 'express'
import { CategoryRepository } from '../domain/repositories/CategoryRepository.js';
import { CategoryService } from '../services/CategoryService.js';
import { CategoryController } from '../controllers/CategoryController.js';
import { requireAuth } from "../middlewares/authMiddleware.js";
import { idParam, upsertCategory } from '../validators/categoryValidators.js';

/**
 * Category Routes
 *
 * Provides CRUD operations for user categories,
 * including searching and user-specific listings.
 */

// Dependency Injection
const repository = new CategoryRepository();
const service = new CategoryService(repository);
const controller = new CategoryController(service);

export const categoryRoutes = Router();

// Protect all routes
categoryRoutes.use(requireAuth);

// Routes for categories
categoryRoutes.get("/user", controller.listByUser);
categoryRoutes.get('/search', controller.search);
categoryRoutes.get('/', controller.list);
categoryRoutes.get('/:id', idParam, controller.get);
categoryRoutes.post('/', upsertCategory, controller.create);
categoryRoutes.put('/:id', [...idParam, upsertCategory], controller.update);
categoryRoutes.delete('/:id', idParam, controller.delete);

import { Router } from 'express'
import { UserRepository } from '../domain/repositories/UserRepository.js';
import { UserService } from '../services/UserService.js';
import { UserController } from '../controllers/UserController.js';

import { idParam, createUser, updateUserProfile } from '../validators/userValidators.js';

/**
 * User Routes
 * -----------
 * Handles all CRUD operations for users.
 *
 * Features:
 *  • Create new users
 *  • Update profile information
 *  • Search and retrieve users
 *  • Delete users
 */

// Dependency Injection
const repository = new UserRepository();
const service = new UserService(repository);
const controller = new UserController(service);

export const userRoutes = Router();

// Routes for users
userRoutes.get('/', controller.list);
userRoutes.get('/search', controller.search);
userRoutes.get('/:id', idParam, controller.get);
userRoutes.post('/', createUser, controller.create);
userRoutes.put('/:id', [...idParam, ...updateUserProfile], controller.update);
userRoutes.delete('/:id', idParam, controller.delete);

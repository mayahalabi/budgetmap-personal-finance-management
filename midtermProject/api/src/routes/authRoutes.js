import { Router } from 'express';
import { AuthRepository } from '../domain/repositories/AuthRepository.js';
import { AuthService } from '../services/AuthService.js';
import { AuthController } from '../controllers/AuthController.js';
import { registerValidator, loginValidator } from '../validators/authValidators.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

/**
 * Defines authentication-related routes for registration,
 * login, password change, and user profile retrieval.
 */

const repository = new AuthRepository();
const service = new AuthService(repository);
const controller = new AuthController(service);

export const authRoutes = Router();

// Register new user
authRoutes.post('/register', registerValidator, controller.register);

// Log in existing user
authRoutes.post('/login', loginValidator, controller.login);

// Fetch authenticated user info
authRoutes.get('/me', requireAuth, controller.me);

// Change user password
authRoutes.put("/change-password", requireAuth, controller.changePassword);

import { Router } from 'express'
import { TransactionRepository } from '../domain/repositories/TransactionRepository.js';
import { TransactionService } from '../services/TransactionService.js';
import { TransactionController } from '../controllers/TransactionController.js';

import { BudgetRepository } from "../domain/repositories/BudgetRepository.js";
import { UserRepository } from "../domain/repositories/UserRepository.js";
import { EmailService } from "../services/EmailService.js";


import { NotificationRepository } from "../domain/repositories/NotificationRepository.js";
import { NotificationService } from "../services/NotificationService.js";

import { requireAuth } from "../middlewares/authMiddleware.js";

import { idParam, upsertTransaction } from '../validators/transactionValidator.js';

/**
 * Transaction Routes
 * ------------------
 * Handles all CRUD operations for user transactions.
 *
 * Features:
 *  • Create, update, delete transactions
 *  • Fetch transactions for logged-in user
 *  • Search transactions
 *  • Get spending grouped by category
 *  • Sends emails + notifications on create
 */

// Dependency Injection
const transactionRepository = new TransactionRepository();
const budgetRepository = new BudgetRepository();
const userRepository = new UserRepository();
const emailService = new EmailService();

const notificationRepository = new NotificationRepository();
const notificationService = new NotificationService(notificationRepository);


const service = new TransactionService(
    transactionRepository,
    budgetRepository,
    userRepository,
    emailService,
    notificationService
);

const controller = new TransactionController(service);

export const transactionRoutes = Router();

// Protect All Routes
transactionRoutes.use(requireAuth);

// Routes for transactions
transactionRoutes.get("/user", controller.listByUser);
transactionRoutes.get("/search", controller.search);
transactionRoutes.get("/", controller.list);
transactionRoutes.get("/:id", idParam, controller.get);
transactionRoutes.post("/", upsertTransaction, controller.create);
transactionRoutes.put("/:id", [...idParam, upsertTransaction], controller.update);
transactionRoutes.delete("/:id", idParam, controller.delete);
transactionRoutes.get("/spending-by-category", controller.getSpendingByCategory);

import { Router } from "express";
import { DashboardController } from "../controllers/DashboardController.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

/**
 * Dashboard Routes
 * ----------------
 * Returns analytics and summary data for a user’s dashboard.
 *
 * Route:
 *   GET /dashboard → Returns summary, category spending, trends, and goals
 */

// Instantiate controller
const controller = new DashboardController();

// Create router
export const dashboardRoutes = Router();

// For now (testing mode, without JWT)
dashboardRoutes.get("/", requireAuth, controller.getDashboard);

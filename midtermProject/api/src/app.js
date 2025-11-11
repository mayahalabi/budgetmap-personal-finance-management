import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { healthCheck } from './config/db.js';
import { errorHandler } from './middlewares/errorHandler.js';

// All Routes
import { userRoutes } from './routes/userRoutes.js';
import { transactionRoutes } from './routes/transactionRoutes.js';
import { goalRoutes } from './routes/goalRoutes.js';
import { categoryRoutes } from './routes/categoryRoutes.js';
import { budgetRoutes } from './routes/budgetRoutes.js';
import { notificationRoutes } from './routes/notificationRoutes.js';
import { authRoutes } from './routes/authRoutes.js';
import { contactRoutes } from './routes/contactRoutes.js';
import { dashboardRoutes } from './routes/dashboardRoutes.js';

import { reportRoutes } from './routes/reportRoutes.js';

// Environment setup
dotenv.config();

// Initialize app
export const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get('/health', async (req, res) => {
    try {
        res.json({ ok: await healthCheck() })
    } catch (e) {
        res.status(500).json({ ok: false })
    }
});

app.use('/api/users', userRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportRoutes);

app.use(errorHandler);

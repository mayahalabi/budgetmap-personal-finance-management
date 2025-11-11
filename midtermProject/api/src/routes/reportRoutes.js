import { Router } from "express";
import { pool } from "../config/db.js";
import { ReportRepository } from "../domain/repositories/ReportRepository.js";
import { ReportService } from "../services/ReportService.js";
import { ReportController } from "../controllers/ReportController.js";

export const reportRoutes = Router();

const repository = new ReportRepository(pool);
const service = new ReportService(repository);
const controller = new ReportController(service);

// ✅ CSV export (no auth)
reportRoutes.get("/monthly/export/csv", controller.exportMonthlyCSV);

import { DashboardService } from "../services/DashboardService.js";

const service = new DashboardService();

export class DashboardController {

    /**
     * Retrieves full dashboard data for the logged-in user.
     * Includes summary stats, category spending, monthly trends, and goals.
     *
     * @route GET /dashboard
     */
    async getDashboard(req, res) {
        try {

            const userId = req.user?.user_id;

            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized: user not found",
                });
            }

            // Run all dashboard queries in parallel for speed
            const [summary, spendingByCategory, incomeVsExpenses, goals] = await Promise.all([
                service.getDashboardStats(userId),
                service.getSpendingByCategory(userId),
                service.getMonthlyTrends(userId),
                service.getGoalProgress(userId),
            ]);

            // Send structured JSON response
            return res.status(200).json({
                success: true,
                data: {
                    summary,
                    spendingByCategory,
                    incomeVsExpenses,
                    goals,
                },
            });
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to load dashboard data.",
                error: err.message,
            });
        }
    }

}

/**
 * Handles report generation and CSV exports for the user.
 * Delegates data building to ReportService.
 */
export class ReportController {

    /**
     * @param {Object} reportService - Handles report data logic
     */
    constructor(reportService) {
        this.reportService = reportService;
    }

    /**
     * Exports a user's monthly report (budgets, transactions, goals)
     * as a downloadable CSV file.
     *
     * @route GET /reports/export-monthly?user_id=&year=&month=
     */
    exportMonthlyCSV = async (req, res, next) => {
        try {
            const { user_id, year, month } = req.query;

            // Basic validation
            if (!user_id) {
                return res.status(400).json({ message: "user_id is required" });
            }

            if (!year || !month) {
                return res.status(400).json({ message: "Year and month are required" });
            }

            const date = `${year}-${month}-01`;

            // Fetch full report
            const report = await this.reportService.getMonthlyReport(user_id, date);

            let csv = "";

            // BUDGETS SECTION
            csv += "=== Budgets ===\n";
            csv += "Budget ID,Limit Amount,Spent,Remaining,Category,Month,Created At\n";

            report.budgets.forEach(b => {
                const remaining = Number(b.limit_amount) - Number(b.spent_amount);

                csv += `${b.budget_id},${b.limit_amount},${b.spent_amount},${remaining},${b.category_name || ""},${b.month},${b.created_at}\n`;
            });

            csv += "\n\n";

            // TRANSACTIONS SECTION
            csv += "=== Transactions ===\n";
            csv += "Transaction ID,Amount,Type,Category,Description,Created At\n";

            report.transactions.forEach(t => {
                csv += `${t.transaction_id},${t.amount},${t.type},${t.category_name || ""},${t.description || ""},${t.created_at}\n`;
            });

            csv += "\n\n";

            // GOALS SECTION
            csv += "=== Goals ===\n";
            csv += "Goal ID,Title,Target Amount,Current Amount,Target Date,Created At\n";

            report.goals.forEach(g => {
                csv += `${g.goal_id},${g.title},${g.target_amount},${g.current_amount},${g.target_date},${g.created_at}\n`;
            });

            // Set download headers
            res.setHeader("Content-Type", "text/csv");
            res.setHeader(
                "Content-Disposition",
                `attachment; filename=monthly_report_${year}_${month}.csv`
            );

            res.send(csv);

        } catch (err) {
            next(err);
        }
    };

}

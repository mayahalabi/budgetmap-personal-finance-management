import { pool } from "../config/db.js";

/**
 * Provides all data needed for the dashboard.
 * Runs summary queries, charts, and goal progress for a specific user.
 */
export class DashboardService {

    /**
     * Returns total income, total expenses, and remaining budget.
     */
    async getDashboardStats(userId) {
        const incomeQuery = `
            SELECT SUM(amount) AS total_income
            FROM transactions
            WHERE user_id = $1 AND type = 'income';
        `;
        const expenseQuery = `
            SELECT SUM(amount) AS total_expense
            FROM transactions
            WHERE user_id = $1 AND type = 'expense';
        `;

        const [income, expense] = await Promise.all([
            pool.query(incomeQuery, [userId]),
            pool.query(expenseQuery, [userId]),
        ]);

        const totalIncome = Number(income.rows[0].total_income);
        const totalExpense = Number(expense.rows[0].total_expense);
        const remainingBudget = totalIncome - totalExpense;

        return { totalIncome, totalExpense, remainingBudget };
    }

    /**
     * Returns total spending grouped by category for the user.
     */
    async getSpendingByCategory(userId) {
        const query = `
            SELECT c.name AS category, COALESCE(SUM(t.amount), 0) AS total
            FROM categories c
            LEFT JOIN transactions t ON c.category_id = t.category_id
            WHERE c.user_id = $1 AND t.type = 'expense'
            GROUP BY c.name;
        `;

        const result = await pool.query(query, [userId]);
        return result.rows;
    }

    /**
     * Returns monthly income and expense totals for chart trends.
     */
    async getMonthlyTrends(userId) {
        const query = `
            SELECT 
                TO_CHAR(t.created_at, 'Mon') AS month,
                SUM(amount) FILTER (WHERE type = 'income') AS income,
                SUM(amount) FILTER (WHERE type = 'expense') AS expense
            FROM transactions t
            WHERE t.user_id = $1
            GROUP BY month, EXTRACT(MONTH FROM t.created_at)
            ORDER BY EXTRACT(MONTH FROM t.created_at);
        `;

        const result = await pool.query(query, [userId]);
        return result.rows;
    }

    /**
     * Returns each goal with its current progress percentage.
     */
    async getGoalProgress(userId) {
        const query = `
            SELECT 
                title,
                current_amount,
                target_amount,
                ROUND((current_amount / target_amount) * 100, 1) AS progress
            FROM goals
            WHERE user_id = $1;
        `;

        const result = await pool.query(query, [userId]);
        return result.rows;
    }

}
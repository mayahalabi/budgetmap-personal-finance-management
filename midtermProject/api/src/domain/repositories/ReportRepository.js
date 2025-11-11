/**
 * Repository for generating monthly financial reports.
 *
 * The ReportRepository collects budgets, transactions,
 * and goals for a specific user and month. It is used by
 * the reporting service and controller to build the
 * "Monthly Report" view in the dashboard.
 */
export class ReportRepository {
    constructor(pool) {
        this.pool = pool;
    }

    /**
     * Get all report-related data for a given month.
     *
     * @param {number|string} userId - The user requesting the report.
     * @param {string} date - Any date within the desired month (YYYY-MM-DD).
     * @returns {Promise<Object>} An object containing:
     *    - budgets: Budget details with spent and remaining amounts
     *    - transactions: All transactions for that month
     *    - goals: Goals created during that month
     */
    async getMonthlyReport(userId, date) {

        // Budgets with spent and remaining calculation
        const budgets = await this.pool.query(`
            SELECT 
                b.*,
                c.name AS category_name,
                COALESCE(SUM(t.amount), 0) AS spent_amount
            FROM budgets b
            LEFT JOIN categories c 
                ON c.category_id = b.category_id
            LEFT JOIN transactions t
                ON t.category_id = b.category_id
                AND t.user_id = b.user_id
                AND t.type = 'expense'
                AND DATE_TRUNC('month', t.created_at) = DATE_TRUNC('month', b.month)
            WHERE b.user_id = $1
              AND DATE_TRUNC('month', b.month) = DATE_TRUNC('month', $2::date)
            GROUP BY b.budget_id, c.name;
        `, [userId, date]);


        // Transactions for that month
        const transactions = await this.pool.query(`
            SELECT 
                t.*,
                c.name AS category_name
            FROM transactions t
            LEFT JOIN categories c 
                ON c.category_id = t.category_id
            WHERE t.user_id = $1
              AND DATE_TRUNC('month', t.created_at) = DATE_TRUNC('month', $2::date);
        `, [userId, date]);


        // Goals created in that month
        const goals = await this.pool.query(`
            SELECT *
            FROM goals
            WHERE user_id = $1
              AND DATE_TRUNC('month', created_at) = DATE_TRUNC('month', $2::date);
        `, [userId, date]);


        return {
            budgets: budgets.rows,
            transactions: transactions.rows,
            goals: goals.rows
        };

    }

}

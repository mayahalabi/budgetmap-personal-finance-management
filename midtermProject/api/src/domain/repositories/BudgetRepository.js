import { pool } from "../../config/db.js";
import { Budget } from "../entities/Budget.js";

/**
 * BudgetRepository
 * ----------------
 * Handles all database operations related to budgets.
 * Includes creating, updating, deleting, and fetching budgets,
 * as well as monthly spending calculations for dashboards.
 */
export class BudgetRepository {

    /**
     * Create a new budget.
     */
    async create({ category_id, limit_amount, month, user_id }) {
        const sql = `
            INSERT INTO budgets (category_id, limit_amount, month, user_id)
            VALUES ($1, $2, $3, $4)
            RETURNING budget_id, category_id, limit_amount, month, user_id,
                created_at, updated_at;
        `;
        const { rows } = await pool.query(sql, [
            category_id,
            limit_amount,
            month,
            user_id
        ]);
        return rows.length ? new Budget(rows[0]) : null;
    }

    /**
     * Update an existing budget.
     */
    async update(id, { limit_amount, category_id, month }) {
        const sql = `
            UPDATE budgets
            SET limit_amount = $1, category_id = $2, month = $3, updated_at = NOW()
            WHERE budget_id = $4
            RETURNING budget_id, category_id, limit_amount, month, user_id
                      created_at, updated_at;
        `;
        const { rows } = await pool.query(sql, [limit_amount, category_id, month, id]);
        return rows.length ? new Budget(rows[0]) : null;
    }

    /**
     * Find all budgets (admin-level use).
     */
    async findAll() {
        const sql = `
            SELECT budget_id, period, limit_amount, start_date, end_date,
                   created_at, updated_at, user_id
            FROM budgets
            ORDER BY budget_id DESC;
        `;
        const { rows } = await pool.query(sql);
        return rows.map(r => new Budget(r));
    }

    /**
     * Find a budget by its ID.
     */
    async findBy(id) {
        const sql = `
            SELECT budget_id, period, limit_amount, start_date, end_date,
                   created_at, updated_at, user_id
            FROM budgets
            WHERE budget_id = $1;
        `;
        const { rows } = await pool.query(sql, [id]);
        return rows.length ? new Budget(rows[0]) : null;
    }

    /**
     * Delete a budget.
     */
    async delete(id) {
        const { rowCount } = await pool.query(
            'DELETE FROM budgets WHERE budget_id = $1',
            [id]
        );
        return rowCount > 0;
    }

    /**
     * Get all budgets for a user for a given month,
     * with spent amount, remaining, and progress %.
     */
    async findAllByUserId(userID, monthDate) {
        const sql = `
        SELECT 
            b.budget_id,
            c.name AS category,
            b.limit_amount,
            SUM(t.amount) AS spent,
            (b.limit_amount - SUM(t.amount)) AS remaining,
            ROUND((SUM(t.amount) / NULLIF(b.limit_amount, 0)) * 100, 2) AS progress
        FROM budgets b
        JOIN categories c
            ON c.category_id = b.category_id
        LEFT JOIN transactions t
            ON t.category_id = b.category_id
            AND t.user_id = b.user_id
            AND t.type = 'expense'
            AND t.created_at >= DATE_TRUNC('month', $2::date)
            AND t.created_at < DATE_TRUNC('month', $2::date) + INTERVAL '1 month'
        WHERE b.user_id = $1
            AND b.month = DATE_TRUNC('month', $2::date)
        GROUP BY b.budget_id, c.name, b.limit_amount
        ORDER BY b.budget_id;
    `;

        const { rows } = await pool.query(sql, [userID, monthDate]);
        return rows;
    }

    /**
     * Search budgets by category name for a given month.
     */
    async search(query, userId, monthDate) {
        const sql = `
        SELECT 
            b.budget_id,
            c.name AS category,
            b.limit_amount,
            SUM(t.amount) AS spent,
            (b.limit_amount - SUM(t.amount)) AS remaining,
            ROUND((SUM(t.amount) / NULLIF(b.limit_amount, 0)) * 100, 2) AS progress
        FROM budgets b
        JOIN categories c
            ON c.category_id = b.category_id
        LEFT JOIN transactions t
            ON t.category_id = b.category_id
            AND t.user_id = b.user_id
            AND t.type = 'expense'
            AND t.created_at >= DATE_TRUNC('month', $2::date)
            AND t.created_at < DATE_TRUNC('month', $2::date) + INTERVAL '1 month'
        WHERE 
            b.user_id = $1
            AND b.month = DATE_TRUNC('month', $2::date)
            AND LOWER(c.name) LIKE LOWER($3)
        GROUP BY 
            b.budget_id, c.name, b.limit_amount
        ORDER BY 
            b.budget_id;
    `;

        const { rows } = await pool.query(sql, [userId, monthDate, `%${query}%`]);
        return rows;
    }

    /**
     * Find if a user already has a budget for a specific category THIS month.
     */
    async findByCategory(user_id, category_id) {
        const sql = `
        SELECT 
            b.budget_id,
            b.user_id,
            b.category_id,
            b.limit_amount,
            b.month,
            c.name AS category_name
        FROM budgets b
        JOIN categories c ON c.category_id = b.category_id
        WHERE b.user_id = $1
          AND b.category_id = $2
          AND b.month = DATE_TRUNC('month', NOW())
        LIMIT 1;
    `;

        const { rows } = await pool.query(sql, [user_id, category_id]);
        return rows[0] || null;
    }

}

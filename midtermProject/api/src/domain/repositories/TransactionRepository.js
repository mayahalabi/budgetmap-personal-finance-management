import { pool } from "../../config/db.js";
import { Transaction } from "../entities/Transaction.js";

/**
 * Repository for handling transaction-related database operations.
 *
 * Provides methods to create, read, update, delete, and search
 * user transactions. Also supports category spending summaries
 * for the current month.
 */
export class TransactionRepository {

    /**
     * Creates a new transaction.
     *
     * @param {Object} param0
     * @param {number} param0.amount - Transaction amount.
     * @param {string} param0.type - "income" or "expense".
     * @param {string} param0.description - Optional transaction note.
     * @param {number|string} param0.user_id - Owner of the transaction.
     * @param {number|string} param0.category_id - Related category.
     * @returns {Promise<Object>} The created transaction, including category_name.
     */
    async create({ amount, type, description, user_id, category_id }) {
        const sql = `
            INSERT INTO transactions (amount, type, description, user_id, category_id)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING transaction_id, amount, type, description,
                      user_id, category_id, created_at, updated_at;
        `;
        const { rows } = await pool.query(sql, [amount, type, description, user_id, category_id]);
        const transaction = rows[0];

        // Fetch category name right away
        const catResult = await pool.query(
            'SELECT name FROM categories WHERE category_id = $1',
            [transaction.category_id]
        );

        return {
            ...transaction,
            category_name: catResult.rows[0]?.name || null,
        };

    }

    /**
     * Updates an existing transaction and returns the updated entity.
     */
    async update(id, { amount, type, description, category_id }) {
        const sql = `
            UPDATE transactions
            SET amount = $1, type = $2, description = $3, category_id = $4, updated_at = NOW()
            WHERE transaction_id = $5
            RETURNING transaction_id, amount, type, description,
                      user_id, category_id, created_at, updated_at;
        `;
        const { rows } = await pool.query(sql, [amount, type, description, category_id, id]);
        return rows.length ? new Transaction(rows[0]) : null;
    }

    /**
     * Retrieves all transactions across all users.
     */
    async findAll() {
        const sql = `
            SELECT transaction_id, amount, type, description,
                   user_id, category_id, created_at, updated_at
            FROM transactions
            ORDER BY transaction_id DESC;
        `;
        const { rows } = await pool.query(sql);
        return rows.map(r => new Transaction(r));
    }

    /**
     * Retrieves all transactions for a specific user, including category names.
     */
    async findAllByUserId(user_id) {
        const sql = `
            SELECT 
                t.transaction_id,
                t.user_id,
                t.description,
                t.type,
	            t.category_id,
                c.name AS category_name,
                t.amount,
                t.created_at,
                t.updated_at
            FROM transactions t
            LEFT JOIN categories c ON t.category_id = c.category_id
            WHERE t.user_id = $1
            ORDER BY t.created_at DESC;
    `;
        const { rows } = await pool.query(sql, [user_id]);
        return rows.map(r => new Transaction(r));
    }

    /**
     * Finds a transaction by its ID.
     */
    async findBy(id) {
        const sql = `
            SELECT transaction_id, amount, type, description,
                   user_id, category_id, created_at, updated_at
            FROM transactions
            WHERE transaction_id = $1;
        `;
        const { rows } = await pool.query(sql, [id]);
        return rows.length ? new Transaction(rows[0]) : null;
    }

    /**
     * Deletes a transaction by ID.
     */
    async deleteTransaction(id) {
        const { rowCount } = await pool.query('DELETE FROM transactions WHERE transaction_id = $1', [id]);
        return rowCount > 0;
    }

    /**
     * Searches transactions by keyword in description or category name.
     */
    async search(query, userId) {
        const sql = `
        SELECT 
            t.transaction_id,
            t.amount,
            t.type,
            t.description,
            t.user_id,
            t.category_id,
            t.created_at,
            t.updated_at,
            c.name AS category_name
        FROM transactions t
        LEFT JOIN categories c 
            ON t.category_id = c.category_id
        WHERE 
            t.user_id = $2
            AND (
                LOWER(t.description) LIKE LOWER($1)
                OR LOWER(c.name) LIKE LOWER($1)
            )
        ORDER BY t.created_at DESC;
    `;

        const { rows } = await pool.query(sql, [`%${query}%`, userId]);
        return rows;
    }

    /**
     * Calculates total spending in a specific category for the current month.
     */
    async sumCategoryThisMonth(id, category_id) {
        const { rows } = await pool.query(
            `SELECT SUM(amount) AS total
            FROM transactions
            WHERE user_id = $1
                AND category_id = $2
                AND type = 'expense'
                AND created_at >= DATE_TRUNC('month', NOW())
                AND created_at < DATE_TRUNC('month', NOW()) + INTERVAL '1 month';`,
            [id, category_id]
        );

        return Number(rows[0].total);
    }

    /**
     * Get total spendings for each Category.
     */
    async getSpendingByCategory(user_id) {
        const sql = `
        SELECT 
            c.name AS category,
            COALESCE(SUM(t.amount), 0) AS total
        FROM categories c
        LEFT JOIN transactions t 
            ON t.category_id = c.category_id
            AND t.user_id = $1
            AND t.type = 'expense'
            AND DATE_TRUNC('month', t.created_at) = DATE_TRUNC('month', NOW())
        WHERE c.user_id = $1
        GROUP BY c.name
        ORDER BY total DESC;
    `;

        const { rows } = await pool.query(sql, [user_id]);
        return rows;
    }

}

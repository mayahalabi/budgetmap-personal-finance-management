import { pool } from "../../config/db.js";
import { Goal } from "../entities/Goal.js";

/**
 * GoalRepository
 * --------------
 * Handles all database operations for financial goals.
 * Includes creating, updating, deleting, listing, and searching goals.
 */
export class GoalRepository {

    /**
     * Create a new goal.
     */
    async create({ title, target_amount, current_amount, target_date, user_id }) {
        const sql = `
            INSERT INTO goals (title, target_amount, current_amount, target_date, user_id)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING goal_id, title, target_amount, current_amount,
                      target_date, created_at, updated_at, user_id;
        `;
        const { rows } = await pool.query(sql, [title, target_amount, current_amount, target_date, user_id]);
        return rows.length ? new Goal(rows[0]) : null;
    }

    /**
     * Update an existing goal.
     */
    async update(id, { title, target_amount, current_amount, target_date }) {
        const sql = `
            UPDATE goals
            SET title = $1, target_amount = $2, current_amount = $3, target_date = $4, updated_at = NOW()
            WHERE goal_id = $5
            RETURNING goal_id, title, target_amount, current_amount,
                      target_date, created_at, updated_at, user_id;
        `;
        const { rows } = await pool.query(sql, [title, target_amount, current_amount, target_date, id]);
        return rows.length ? new Goal(rows[0]) : null;
    }

    /**
     * Get all goals (admin-level use).
     */
    async findAll() {
        const sql = `
            SELECT goal_id, title, target_amount, current_amount,
                   target_date, created_at, updated_at, user_id
            FROM goals
            ORDER BY goal_id DESC;
        `;
        const { rows } = await pool.query(sql);
        return rows.map(r => new Goal(r));
    }

    /**
     * Get all goals for a specific user with progress calculation.
     */
    async findAllByUserId(userID) {
        const sql = `
            SELECT 
                g.goal_id,
                g.title,
                g.target_amount,
                g.current_amount,
                g.target_date,
                ROUND((g.current_amount / NULLIF(g.target_amount, 0)) * 100, 2) AS progress
            FROM goals g
            WHERE g.user_id = $1
            ORDER BY g.target_date ASC;

        `;

        const { rows } = await pool.query(sql, [userID]);
        return rows;
    }

    /**
     * Find a single goal by ID.
     */
    async findBy(id) {
        const sql = `
            SELECT goal_id, title, target_amount, current_amount,
                   target_date, created_at, updated_at, user_id
            FROM goals
            WHERE goal_id = $1;
        `;
        const { rows } = await pool.query(sql, [id]);
        return rows.length ? new Goal(rows[0]) : null;
    }

    /**
     * Delete a goal.
     */
    async delete(id) {
        const { rowCount } = await pool.query(
            'DELETE FROM goals WHERE goal_id = $1',
            [id]
        );
        return rowCount > 0;
    }

    /**
     * Search goals by title (case-insensitive).
     */
    async search(query, userId) {
        const sql = `
        SELECT 
            goal_id,
            title,
    		target_amount,
    		current_amount,
    		target_date,
            user_id,
            created_at,
            updated_at
        FROM goals
        WHERE 
            user_id = $2
            AND LOWER(title) LIKE LOWER($1)
        ORDER BY created_at DESC;
    `;

        const { rows } = await pool.query(sql, [`%${query}%`, userId]);
        return rows;
    }

}

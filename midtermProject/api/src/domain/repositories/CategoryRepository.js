import { pool } from "../../config/db.js";
import { Category } from "../entities/Category.js";

/**
 * CategoryRepository
 * ------------------
 * Handles all database operations related to categories.
 * Includes creating, updating, deleting, listing, and searching categories.
 */
export class CategoryRepository {

    /**
     * Create a new category.
     */
    async create({ name, user_id }) {
        const sql = `
            INSERT INTO categories (name, user_id)
            VALUES ($1, $2)
            RETURNING category_id, name, created_at, updated_at, user_id;
        `;
        const { rows } = await pool.query(sql, [name, user_id]);
        return rows.length ? new Category(rows[0]) : null;
    }

    /**
     * Update an existing category.
     */
    async update(id, { name, user_id }) {
        const sql = `
            UPDATE categories
            SET name = $1, updated_at = NOW()
            WHERE category_id = $2
            RETURNING category_id, name, user_id, created_at, updated_at;
        `;
        const { rows } = await pool.query(sql, [name, id]);
        return rows.length ? new Category(rows[0]) : null;
    }

    /**
     * Get all categories (admin-level use).
     */
    async findAll() {
        const sql = `
            SELECT category_id, name, created_at, updated_at, user_id
            FROM categories
            ORDER BY category_id DESC;
        `;
        const { rows } = await pool.query(sql);
        return rows.map(r => new Category(r));
    }

    /**
     * Get all categories owned by a specific user.
     */
    async findAllByUserId(userID) {
        const sql = `
            SELECT category_id, name, created_at, updated_at, user_id
            FROM categories
            WHERE user_id = $1;
        `;

        const { rows } = await pool.query(sql, [userID]);
        return rows.map(r => new Category(r));
    }

    /**
     * Find a category by its ID.
     */
    async findBy(id) {
        const sql = `
            SELECT category_id, name, created_at, updated_at, user_id
            FROM categories
            WHERE category_id = $1;
        `;
        const { rows } = await pool.query(sql, [id]);
        return rows.length ? new Category(rows[0]) : null;
    }

    /**
     * Delete a category.
     * Protects categories that are used in transactions.
     */
    async delete(id, user_id) {
        // 1️Check if this category is linked to any transaction for this user
        const { rows } = await pool.query(
            `SELECT COUNT(*) AS count
         FROM transactions
         WHERE category_id = $1 AND user_id = $2`,
            [id, user_id]
        );

        const count = parseInt(rows[0].count, 10);
        if (count > 0) {
            // Category is in use — don't delete
            return { deleted: false, reason: "in_use" };
        }

        // 2️Safe to delete
        const { rowCount } = await pool.query(
            `DELETE FROM categories WHERE category_id = $1 AND user_id = $2`,
            [id, user_id]
        );

        return { deleted: rowCount > 0, reason: rowCount > 0 ? "ok" : "not_found" };
    }

    /**
     * Search categories by name for a specific user.
     */
    async search(query, userId) {
        const sql = `
        SELECT 
            category_id,
            name,
            user_id,
            created_at,
            updated_at
        FROM categories
        WHERE 
            user_id = $2
            AND LOWER(name) LIKE LOWER($1)
        ORDER BY created_at DESC;
    `;

        const { rows } = await pool.query(sql, [`%${query}%`, userId]);
        return rows;
    }

}

import { pool } from "../../config/db.js";

/**
 * AuthRepository
 * --------------
 * Handles all database operations related to user accounts.
 * Provides methods for user lookup, creation, and password updates.
 */
export class AuthRepository {

    /**
     * Find a user by email (case-insensitive).
     */
    async findByEmail(email) {
        const { rows } = await pool.query(
            `SELECT user_id, first_name, last_name, email, password, avatar_url, created_at, updated_at
             FROM users
             WHERE lower(email) = lower($1)`,
            [email]
        );
        return rows[0] || null;
    }

    /**
     * Create a new user with hashed password + avatar.
     */
    async createUserWithPassword({ first_name, last_name, email, password, avatar_url }) {
        const { rows } = await pool.query(
            `INSERT INTO users (first_name, last_name, email, password, avatar_url, created_at)
             VALUES ($1, $2, $3, $4, $5, NOW())
             RETURNING user_id, first_name, last_name, email, avatar_url, created_at, updated_at`,
            [first_name, last_name, email, password, avatar_url]
        );
        return rows[0];
    }

    /**
     * Get a public-safe user by ID (no password returned).
     */
    async findByIdPublic(id) {
        const { rows } = await pool.query(
            `SELECT user_id, first_name, last_name, email, avatar_url, created_at, updated_at
             FROM users
             WHERE user_id = $1`,
            [id]
        );
        return rows[0] || null;
    }

    /**
     * Update a user's password.
     */
    async updatePassword(userId, hashedPassword) {
        await pool.query(
            `UPDATE users SET password = $1, updated_at = NOW() WHERE user_id = $2`,
            [hashedPassword, userId]
        );
        return true;
    }

    /**
     * Find a user by ID (including password).
     */
    async findById(userId) {
        const { rows } = await pool.query(
            `SELECT user_id, first_name, last_name, email, password, avatar_url, created_at, updated_at
                FROM users
                WHERE user_id = $1;`,
            [userId]
        );
        return rows[0] || null;
    }

};
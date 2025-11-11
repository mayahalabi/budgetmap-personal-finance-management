import { pool } from "../../config/db.js";
import { Notification } from "../entities/Notification.js";

/**
 * NotificationRepository
 * ----------------------
 * Handles all database operations related to notifications.
 * Includes create, update, list, find, and delete actions.
 */
export class NotificationRepository {

    /**
     * Create a new notification.
     */
    async create({ type, message, user_id }) {
        const sql = `
            INSERT INTO notifications (type, message, user_id)
            VALUES ($1, $2, $3)
            RETURNING notification_id, type, message, created_at, updated_at, user_id;
        `;
        const { rows } = await pool.query(sql, [type, message, user_id]);
        return rows.length ? new Notification(rows[0]) : null;
    }

    /**
     * Update an existing notification.
     */
    async update(id, { type, message, }) {
        const sql = `
        UPDATE notifications
        SET
            type = $1,
            message = $2,
            updated_at = NOW()
        WHERE notification_id = $3
        RETURNING
            notification_id, type, message, is_read, read_at,
            created_at, updated_at, user_id;
    `;
        const { rows } = await pool.query(sql, [type, message, id]);
        return rows.length ? new Notification(rows[0]) : null;
    }

    /**
     * Retrieve all notifications.
     */
    async findAll() {
        const sql = `
            SELECT notification_id, type, message, created_at, updated_at, user_id
            FROM notifications
            ORDER BY notification_id DESC;
        `;
        const { rows } = await pool.query(sql);
        return rows.map(r => new Notification(r));
    }

    /**
     * Find a single notification by ID.
     */
    async findBy(id) {
        const sql = `
            SELECT notification_id, type, message, created_at, updated_at, user_id
            FROM notifications
            WHERE notification_id = $1;
        `;
        const { rows } = await pool.query(sql, [id]);
        return rows.length ? new Notification(rows[0]) : null;
    }

    /**
     * Find notifications by user id.
     */
    async findAllByUserId(user_id) {
        const sql = `
                SELECT 
                n.notification_id,
                n.type,
                n.message,
                n.created_at,
                n.updated_at
            FROM notifications n
            LEFT JOIN users u ON n.user_id = u.user_id
            WHERE n.user_id = $1;
        `;
        const { rows } = await pool.query(sql, [user_id]);
        return rows.map(r => new Notification(r));
    }

    /**
     * Delete a notification.
     */
    async delete(id) {
        const { rowCount } = await pool.query(
            'DELETE FROM notifications WHERE notification_id = $1',
            [id]
        );
        return rowCount > 0;
    }

}

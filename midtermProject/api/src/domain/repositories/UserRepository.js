import { pool } from "../../config/db.js";
import { User } from "../entities/User.js";

export class UserRepository {

    async create({ first_name, last_name, email, password, avatar_url }) {
        const sql = `
            INSERT INTO users (first_name, last_name, email, password, avatar_url)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING user_id, first_name, last_name, email, password, avatar_url, created_at, updated_at;
        `;
        const { rows } = await pool.query(sql, [first_name, last_name, email, password, avatar_url]);
        return new User(rows[0]);
    }

    async update(id, { first_name, last_name, email }) {
        const sql = `
            UPDATE users
            SET first_name = $1, last_name = $2, email = $3, updated_at = NOW()
            WHERE user_id = $4
            RETURNING user_id, first_name, last_name, email, password, avatar_url, created_at, updated_at;
        `;
        const { rows } = await pool.query(sql, [first_name, last_name, email, id]);

        return rows[0] ? new User(rows[0]) : null;
    }

    async findAll() {
        const sql = `
            SELECT user_id, first_name, last_name, email, password, avatar_url, created_at, updated_at
            FROM users
            ORDER BY user_id DESC;
        `;
        const { rows } = await pool.query(sql);
        return rows.map(r => new User(r));
    }

    async findById(id) {
        const sql = `
            SELECT user_id, first_name, last_name, email, password, avatar_url, created_at, updated_at
            FROM users
            WHERE user_id = $1;
        `;

        const { rows } = await pool.query(sql, [id]);
        return rows[0] ? new User(rows[0]) : null;
    }

    async delete(id) {
        const { rowCount } = await pool.query('DELETE FROM users WHERE user_id = $1', [id])
        return rowCount > 0;
    }

}

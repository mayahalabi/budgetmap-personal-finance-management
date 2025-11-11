import bcrypt from 'bcrypt';
import { signAccess } from '../utils/jwt.js';

const SALT_ROUNDS = 12;

/**
 * Handles core authentication operations.
 *
 * Provides:
 *   • User registration
 *   • Login + JWT token creation
 *   • Password reset + password change
 *   • Public user profile retrieval
 *
 * Uses bcrypt for hashing and JWT for access tokens.
 */
export class AuthService {

    /**
     * Injects the authentication repository.
     *
     * @param {Object} authRepo - Data access layer for user authentication.
     */
    constructor(authRepo) {
        this.authRepo = authRepo;
    }

    /**
     * Registers a new user.
     * Hashes the password, stores user, and returns access token.
     *
     * @param {Object} data - User details.
     * @returns {Object} Newly created user + token OR error.
     */
    async register({ first_name, last_name, email, password, avatar_url }) {
        const exists = await this.authRepo.findByEmail(email);
        if (exists) return { error: 'Email already in use', status: 409 };

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        const user = await this.authRepo.createUserWithPassword({
            first_name,
            last_name,
            email,
            password: hashedPassword,
            avatar_url,
        });

        const accessToken = signAccess({ sub: user.user_id });
        return { user, accessToken };
    }

    /**
     * Authenticates a user with email and password.
     * Returns safe user info and a new access token.
     *
     * @param {Object} credentials
     * @returns {Object} user + token OR error.
     */
    async login({ email, password }) {
        const user = await this.authRepo.findByEmail(email);
        if (!user || !user.password)
            return { error: 'Incorrect email or password. Please try again.', status: 401 };

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return { error: 'Incorrect email or password. Please try again.', status: 401 };

        const token = signAccess({ sub: user.user_id });
        const { user_id, first_name, last_name, avatar_url } = user;
        return { user: { user_id, first_name, last_name, avatar_url, email: user.email }, token };
    }

    /**
     * Requests a password reset email.
     *
     * @route POST /auth/forgot
     */
    async requestPasswordReset(email) {
        const res = await fetch(`${API}/auth/forgot`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });
        if (!res.ok) throw new Error((await res.json()).message || "Failed to send reset link");
        return res.json();
    }

    /**
     * Resets password using token + new password.
     *
     * @route POST /auth/reset
     */
    async resetPassword({ uid, token, password }) {
        const res = await fetch(`${API}/auth/reset`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ uid, token, password }),
        });
        if (!res.ok) throw new Error((await res.json()).message || "Failed to reset password");
        return res.json();
    }

    /**
     * Changes password for logged-in user.
     * Verifies old password before updating to new hash.
     *
     * @route PUT /auth/change-password
     */
    async changePassword(userId, oldPassword, newPassword) {
        const user = await this.authRepo.findById(userId);

        if (!user) {
            return { error: "User not found", status: 404 };
        }

        // Compare old password
        const match = await bcrypt.compare(oldPassword, user.password);
        if (!match) {
            return { error: "Old password is incorrect", status: 400 };
        }

        // Hash new password
        const hashed = await bcrypt.hash(newPassword, SALT_ROUNDS);

        // Update in DB
        await this.authRepo.updatePassword(userId, hashed);

        return { message: "Password updated successfully!" };
    }

    /**
     * Retrieves the public profile of the logged-in user.
     *
     * @route GET /auth/me
     */
    async me(userId) {
        return this.authRepo.findByIdPublic(userId);
    }
    
}

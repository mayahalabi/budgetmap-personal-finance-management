import { validationResult } from 'express-validator';

/**
 * Handles authentication-related HTTP requests.
 *
 * Provides endpoints for user registration, login, and retrieving
 * the authenticated user's profile.
 */
export class AuthController {

    /**
     * Initializes the controller with an AuthService instance.
     *
     * @param {Object} authService - The service responsible for authentication logic.
     */
    constructor(authService) {
        this.authService = authService;
    }

    /**
     * Validates request data and sends a 400 response if errors exist.
     *
     * @private
     * @param {Object} req - Express request object.
     * @param {Object} res - Express response object.
     * @returns {boolean} True if validation failed, false otherwise.
     */
    _handleValidation(req, res) {
        const v = validationResult(req);
        if (!v.isEmpty()) {
            const firstError = v.array()[0];
            res.status(400).json({
                message: firstError.msg,
                errors: v.array(),
            });
            return true;
        }
        return false;
    }

    /**
     * Registers a new user.
     *
     * @route POST /auth/register
     */
    register = async (req, res, next) => {
        try {
            if (this._handleValidation(req, res)) return;

            const result = await this.authService.register(req.body);

            if (result?.error)
                return res.status(result.status).json({ message: result.error });

            res.status(201).json({
                user: {
                    user_id: result.user_id,
                    first_name: result.first_name,
                    last_name: result.last_name,
                    email: result.email,
                    avatar_url: result.avatar_url,
                },
                token: result.token,
                message: "Registered successfully",
            });

        } catch (e) {
            next(e);
        }
    };

    /**
     * Authenticates a user and returns a JWT token.
     *
     * @route POST /auth/login
     */
    login = async (req, res, next) => {
        try {
            if (this._handleValidation(req, res)) return;

            const result = await this.authService.login(req.body);

            if (result?.error)
                return res.status(result.status).json({ message: result.error });

            res.status(201).json({
                user: result.user,
                token: result.token,
                message: "Registered successfully",
            });

        } catch (e) {
            next(e);
        }
    };

    /**
     * Changes the logged-in user's password.
     * Validates input, checks old password,
     * updates to the new one, and returns a status message.
     */
    changePassword = async (req, res, next) => {
        try {
            const userId = req.user.user_id;
            const { oldPassword, newPassword } = req.body;

            if (!oldPassword || !newPassword) {
                return res.status(400).json({ message: "Both passwords are required" });
            }

            const result = await this.authService.changePassword(
                userId,
                oldPassword,
                newPassword
            );

            if (result.error) {
                return res.status(result.status).json({ message: result.error });
            }

            res.json({ message: result.message });

        } catch (err) {
            next(err);
        }
    };

    /**
     * Returns the currently authenticated user's profile.
     *
     * @route GET /auth/me
     */
    me = async (req, res, next) => {
        try {
            const user = await this.authService.me(req.user.user_id);
            if (!user)
                return res.status(404).json({ message: 'User not found' });

            res.json(user);
        } catch (e) {
            next(e);
        }
    };

}

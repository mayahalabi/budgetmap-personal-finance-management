import { verifyAccess } from '../utils/jwt.js';

/**
 * Authentication Middleware
 *
 * Validates the JWT token in the Authorization header and
 * attaches the decoded user info to req.user as `user_id`.
 *
 * Expected header format:
 *   Authorization: Bearer <token>
 */
export const requireAuth = (req, res, next) => {
    const [scheme, token] = (req.headers.authorization || '').split(' ');

    // Check if Authorization header exists and follows Bearer format
    if (scheme !== 'Bearer' || !token) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
        // Verify token and extract payload
        const payload = verifyAccess(token);

        // Attach user ID to request object for later use
        req.user = { user_id: payload.sub };

        next(); // continue to next middleware or controller
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
};

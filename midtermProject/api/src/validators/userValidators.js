
import {body, param} from 'express-validator';

/**
 * Validate the `id` parameter
 */
export const idParam = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('User ID must be an integer')
];

/**
 * Validation for creating or updating a user
 */
export const createUser  = [
    body('first_name')
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('First name must be between 1 and 100 characters'),

    body('last_name')
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Last name must be between 1 and 100 characters'),

    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid email is required'),

    body('password')
        .isString()
        .isLength({ min: 6, max: 255 })
        .withMessage('Password must be between 6 and 255 characters'),
];

/**
 * Validation for updating user profile (all fields optional)
 * Used in settings page where users update their own info
 */
export const updateUserProfile = [
    body('first_name')
        .optional()
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('First name must be between 1 and 100 characters'),

    body('last_name')
        .optional()
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Last name must be between 1 and 100 characters'),

    body('email')
        .optional()
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid email is required'),

    body('password')
        .optional()
        .isString()
        .isLength({ min: 6, max: 255 })
        .withMessage('Password must be between 6 and 255 characters'),
];

/**
 * Legacy: Keep for backward compatibility
 * Alias for createUser
 */
export const upsertUser = createUser;

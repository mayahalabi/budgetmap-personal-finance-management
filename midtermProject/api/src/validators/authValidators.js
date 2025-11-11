import { body } from 'express-validator';

/**
 * Common email validation rule
 */
const email = body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('A valid email address is required');

/**
 * Validation rules for user registration
 */
export const registerValidator = [
    body('first_name')
        .notEmpty()
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('First name is required and must be between 1–100 characters'),

    body('last_name')
        .notEmpty()
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Last name is required and must be between 1–100 characters'),

    email,

    body('password')
        .isString()
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters long'),
];

/**
 * Validation rules for user login
 */
export const loginValidator = [
    email,
    body('password')
        .notEmpty()
        .withMessage('Password required')
];

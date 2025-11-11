
import {body, param} from 'express-validator';

/**
 * Validate the `id` parameter
 */
export const idParam = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('Goal ID must be an integer')
];

/**
 * Validation for creating or updating a goal
 */
export const upsertGoal = [
    body('title')
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Title must be between 1 and 255 characters'),

    body('target_amount')
        .isFloat({ gt: 0 })
        .withMessage('Target amount must be a positive number'),

    body('current_amount')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('Current amount must be a non-negative number'),

    body('target_date')
        .isISO8601()
        .toDate()
        .withMessage('Target date must be a valid date (ISO 8601 format)'),

]

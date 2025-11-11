
import { body, param } from 'express-validator';

/**
 * Validate the `id` parameter
 */
export const idParam = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('Budget ID must be an integer')
];

/**
 * Validation for creating or updating a budget
 */
export const upsertBudget = [
    body('category_id')
        .isInt({ gt: 0 })
        .withMessage('Category ID must be a positive integer'),

    body('limit_amount')
        .isFloat({ gt: 0 })
        .withMessage('Limit amount must be a positive number'),

    body('month')
        .isISO8601()
        .withMessage('Month must be a valid date in ISO format (YYYY-MM-DD)'),
]

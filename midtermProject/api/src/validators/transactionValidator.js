
import { body, param } from 'express-validator';

/**
 * Validate the `id` parameter
 */
export const idParam = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('Transaction ID must be a positive integer')
];

/**
 * Validation for creating or updating a transaction
 */
export const upsertTransaction = [
    body('amount')
        .isFloat({ gt: 0 })
        .withMessage('Amount must be a positive number'),

    body('type')
        .isIn(['income', 'expense'])
        .withMessage('Type must be either "income" or "expense"'),

    body('category_id')
        .isInt({ gt: 0 })
        .withMessage('Category ID must be a positive integer'),

    body('description')
        .optional()
        .isString()
        .isLength({ max: 255 })
        .withMessage('Description must be a string up to 255 characters'),
]

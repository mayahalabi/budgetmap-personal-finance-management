
import { body, param } from 'express-validator';

/**
 * Validate the `id` parameter
 */
export const idParam = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('Category ID must be an integer')
];

/**
 * Validation for creating or updating a category
 */
export const upsertCategory = [
    body('name')
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Category name must be between 1 and 100 characters'),

]

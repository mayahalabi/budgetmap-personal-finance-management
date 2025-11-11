
import {body, param} from 'express-validator';

/**
 * Validate the `id` parameter
 */
export const idParam = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('Notification ID must be an integer')
];

/**
 * Validation for creating or updating a notification
 */
export const upsertNotification = [
    body('type')
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Type must be a string between 1 and 100 characters'),

    body('message')
        .isString()
        .trim()
        .isLength({ min: 1, max: 500 })
        .withMessage('Message must be a string between 1 and 500 characters'),
    
    body('user_id')
        .isInt({ gt: 0 })
        .withMessage('User ID must be a positive integer'),
]

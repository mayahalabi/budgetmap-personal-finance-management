import { validationResult } from 'express-validator'

/**
 * Handles incoming HTTP requests for notification operations.
 *
 * Validates input, delegates logic to the NotificationService,
 * and sends appropriate JSON responses.
 */
export class NotificationController {

    /**
     * Initializes the controller with a NotificationService instance.
     *
     * @param {Object} notificationService - Service handling notification business logic.
     */
    constructor(notificationService) {
        this.notificationService = notificationService;
    }

    /**
     * Validates incoming request data using express-validator.
     *
     * @private
     */
    _validate(req, res) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        return null;
    }

    /**
     * Retrieves all notifications.
     *
     * @route GET /notifications
     */
    list = async (req, res, next) => {
        try {
            res.json(await this.notificationService.listNotifications());
        } catch (e) {
            next(e);
        }
    }

    /**
     * Retrieves a specific notification by ID.
     *
     * @route GET /notifications/:id
     */
    get = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }
            const notification = await this.notificationService.getNotification(req.params.id);
            if (!notification) {
                return res.status(404).json({ message: 'Notification not found' })
            }
            res.status(200).json(notification)
        } catch (e) {
            next(e);
        }
    }

    /**
     * Creates a new notification.
     *
     * @route POST /notifications
     */
    create = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }
            const newNotification = await this.notificationService.createNotification(req.body);
            res.status(201).json(newNotification);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Updates an existing notification.
     *
     * @route PUT /notifications/:id
     */
    update = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }

            const updatedNotification = await this.notificationService.updateNotification(req.params.id, req.body);
            if (!updatedNotification) {
                return res.status(404).json({ message: 'Notification not found' });
            }
            res.status(201).json(updatedNotification)
        } catch (e) {
            next(e);
        }
    }

    /**
     * Deletes a notification by ID.
     *
     * @route DELETE /notifications/:id
     */
    delete = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }

            const deleted = await this.notificationService.deleteNotification(req.params.id);
            if (!deleted) {
                return res.status(404).json('Notification not found');
            }

            res.status(204).send();

        } catch (e) {
            next(e);
        }
    }

    /**
     * Searches for notification by type.
     *
     * @route GET /notifications/search?q=keyword
     */
    search = async (req, res, next) => {
        try {
            const query = req.query.q;
            if (!query) {
                return res.status(400).json({ message: 'Search query is required' });
            }

            const notifications = await this.notificationService.searchNotifications(query);
            res.json(notifications);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Get notifications for the logged-in user.
     * @route GET /notifications/user
     */
    listByUser = async (req, res, next) => {
        try {
            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            const notifications = await this.notificationService.listNotificationsByUser(userId);
            res.status(200).json(notifications);
        } catch (e) {
            next(e);
        }
    };

}

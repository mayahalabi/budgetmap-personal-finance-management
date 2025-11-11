import NotificationDTO from '../domain/dto/NotificationDTO.js';

/**
 * Handles notification-related business logic between controllers and the repository.
 * Retrieves data, applies logic, and returns NotificationDTO results.
 */
export class NotificationService {

    /**
     * Initializes the NotificationService with a NotificationRepository instance.
     *
     * @param {Object} notificationRepository - An instance of the NotificationRepository used for database operations.
     */
    constructor(notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    /**
     * Retrieves all notifications from the database.
     *
     * @returns {Promise<NotificationDTO[]>} A list of NotificationDTO instances representing all notifications.
     */
    async listNotifications() {
        return (await this.notificationRepository.findAll()).map(NotificationDTO.fromEntity);
    }

    /**
     * Retrieves all notifications for a specific user.
     *
     * @param {number|string} userId - The ID of the logged-in user.
     * @returns {Promise<NotificationDTO[]>} List of NotificationDTO objects.
     */
    async listNotificationsByUser(userId) {
        const notifications = await this.notificationRepository.findAllByUserId(userId);
        return notifications.map(NotificationDTO.fromEntity);
    }

    /**
     * Retrieves a single notification by their ID.
     *
     * @param {number|string} id - The unique identifier of the notification.
     * @returns {Promise<NotificationDTO|null>} The NotificationDTO if found, or null if the notification does not exist.
     */
    async getNotification(id) {
        const notification = await this.notificationRepository.findById(id);
        return notification;
    }

    /**
     * Creates a new notification record.
     *
     * @param {Object} data - The notification properties.
     * @returns {Promise<NotificationDTO>} The newly created NotificationDTO instance.
     */
    async createNotification(data) {
        return NotificationDTO.fromEntity(await this.notificationRepository.create(data))
    }

    /**
     * Updates an existing notification record.
     *
     * @param {number|string} id - The notification ID.
     * @param {Object} data - The updated notification data.
     * @returns {Promise<NotificationDTO|null>} The updated NotificationDTO instance or null if the notification was not found.
     */
    async updateNotification(id, data) {
        const notification = await this.notificationRepository.updateNotification(id, data);
        return notification ? NotificationDTO.fromEntity(notification) : null;
    }

    /**
     * Deletes a notification by ID.
     *
     * @param {number|string} id - The ID of the notification to delete.
     * @returns {Promise<boolean>} True if the notification was deleted, false otherwise.
     */
    async deleteNotification(id) {
        return await this.notificationRepository.deleteNotification(id);
    }

}

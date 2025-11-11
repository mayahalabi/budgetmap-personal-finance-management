/**
 * NotificationDTO
 * ----------------
 * Provides a simple, consistent structure for notification data.
 *
 * Purpose:
 *   • Standardizes notifications across DB, services, and API
 *   • Ensures only safe, relevant fields are returned
 *   • Makes frontend handling predictable (alerts, reminders, etc.)
 */
export default class NotificationDTO {

    /**
     * Create a new DTO instance.
     * @param {Object} param0 - Notification fields
     */
    constructor({ notification_id, type, message, created_at, updated_at, user_id }) {
        this.notification_id = notification_id;
        this.type = type;
        this.message = message;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.user_id = user_id;
    }

    /**
     * Convert a raw DB notification into a DTO.
     * @param {Object} entity - Raw database record
     * @returns {NotificationDTO}
     */
    static fromEntity(entity) {
        return new NotificationDTO(entity);
    }
    
}

/**
 * Notification Entity
 * -------------------
 * Represents a system message sent to a user
 * (alerts, reminders, warnings, etc.).
 */
export class Notification {
    
    /**
     * Create a Notification entity.
     * @param {Object} param0 - Notification fields
     */
    constructor({ notification_id, type, message, created_at, updated_at, user_id }) {
        this.notification_id = notification_id; // unique ID
        this.type = type; // notification type
        this.message = message; // message text
        this.created_at = created_at; // created timestamp
        this.updated_at = updated_at; // last updated timestamp
        this.user_id = user_id; // owner
    }
}

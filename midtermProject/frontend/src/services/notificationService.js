// Base URL for all transaction-related API calls
const API_BASE_URL = 'http://localhost:4000/api';

/**
 * NotificationService
 * ------------------
 * Handles all notification-related API calls.
 * Automatically includes auth token and JSON headers.
 */
class NotificationService {

    /**
     * Generic request helper
     * @param {string} url     API endpoint
     * @param {object} options fetch config (method, body, headers)
     */
    async request(url, options = {}) {

        // Load token from localStorage
        const token = localStorage.getItem("token");

        // Build request config
        const config = {
            headers: {
                'Content-Type': 'application/json', // backend expects JSON
                Authorization: token ? `Bearer ${token}` : undefined,
                ...options.headers
            },
            ...options
        };

        try {

            // Build and send full request
            const response = await fetch(`${API_BASE_URL}${url}`, config);

            // If backend returns 4xx or 5xx
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }

            return await response.json();

        } catch (error) {
            // Handles lost internet / unreachable backend
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error('Network error. Please check your connection.');
            }
            throw error;
        }

    }


    /** Get logged-in user's notifications */
    async getAll() {
        return this.request('/notifications/user');
    }

    /** Get one notification by ID */
    async getById(id) {
        return this.request(`/notifications/${id}`);
    }

    /** Create a new notification */
    async create(transactionData) {
        return this.request('/notifications', {
            method: 'POST',
            body: JSON.stringify(transactionData)
        });
    }

    /** Update an existing notification */
    async update(id, transactionData) {
        return this.request(`/notifications/${id}`, {
            method: 'PUT',
            body: JSON.stringify(transactionData)
        });
    }

    /** Delete a notification */
    async delete(id) {
        return this.request(`/notification/${id}`, {
            method: 'DELETE'
        });
    }

    /** Search notifications */
    async search(query) {
        return this.request(`/notifications/search?q=${encodeURIComponent(query)}`);
    }

}

// Export singleton instance
export const notificationService = new NotificationService();
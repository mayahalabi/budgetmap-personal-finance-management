// Base URL for all settings-related API calls
const API_BASE_URL = "http://localhost:4000/api";

/**
 * SettingsService
 * ---------------
 * Handles profile updates and password changes.
 * Automatically includes auth token in all requests.
 */
class SettingsService {

    /**
     * Sends an HTTP request to the backend.
     *
     * @param {string} url - API endpoint (ex: "/login")
     * @param {object} options - fetch configuration (method, body, headers)
     *
     * Builds the full URL, sends the request, and handles:
     *   - JSON headers
     *   - validation errors
     *   - network errors
     *
     * @returns {Promise<Object|null>} Parsed backend response or null for 204 No Content
     */
    async request(url, options = {}) {

        // Load token from localStorage
        const token = localStorage.getItem("token");

        // Build fetch config
        const config = {
            headers: {
                "Content-Type": "application/json", // backend expects JSON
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

            const data = await response.json();
            return data;

        } catch (error) {
            // Handles lost internet / unreachable backend
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error('Network error. Please check your connection.');
            }
            throw error;
        }

    }

    /** Get user profile by ID */
    getProfile(userId) {
        return this.request(`/users/${userId}`);
    }

    /** Update user profile info */
    updateProfile(userId, data) {
        return this.request(`/users/${userId}`, {
            method: "PUT",
            body: JSON.stringify(data)
        });
    }

    /**
     * Change password for logged-in user
     * @param {object} body - { oldPassword, newPassword }
     */
    changePassword({ oldPassword, newPassword }) {
        return this.request(`/auth/change-password`, {
            method: "PUT",
            body: JSON.stringify({ oldPassword, newPassword })
        });
    }
}

// Export singleton instance
export const settingsService = new SettingsService();

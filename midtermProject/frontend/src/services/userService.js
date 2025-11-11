// Base URL for all user-related API calls
const API_BASE_URL = 'http://localhost:4000/api';

/**
 * UserService
 * -----------
 * Handles all API requests related to users:
 *   - fetch all users
 *   - get user by ID
 *   - create a user
 *   - update a user
 *   - delete a user
 *
 * Every function uses the reusable "request" method below.
 */
class UserService {

    /**
     * Sends an HTTP request to the backend.
     *
     * @param {string} url - API endpoint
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
        const config = {
            headers: {
                'Content-Type': 'application/json', // backend expects JSON
                ...options.headers // allow custom headers
            },
            ...options // spread method, body, etc.
        };

        try {

            // Build and send full request
            const response = await fetch(`${API_BASE_URL}${url}`, config);

            // If backend returns 4xx or 5xx
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }

            // No body returned (204 No Content)
            if (response.status === 204) return null;

            return await response.json();

        } catch (error) {
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new Error('Network error. Please check your connection.');
            }
            throw error;
        }
    }

    /** Fetch all users from backend */
    async getAll() {
        return this.request('/users');
    }

    /** Fetch a single user by their ID */
    async getById(id) {
        return this.request(`/users/${id}`);
    }

    /** Create a new user (admin use) */
    async create(userData) {
        return this.request('/users', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    }

    /** Update an existing user */
    async update(id, userData) {
        return this.request(`/users/${id}`, {
            method: 'PUT',
            body: JSON.stringify(userData)
        });
    }

    /** Delete a user by ID */
    async delete(id) {
        return this.request(`/users/${id}`, {
            method: 'DELETE'
        });
    }
}

// Export singleton instance
export const userService = new UserService();

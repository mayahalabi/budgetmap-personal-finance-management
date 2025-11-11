// Base URL for all goal-related API calls
const API_BASE_URL = 'http://localhost:4000/api';

/**
 * GoalService
 * -----------
 * Handles all goal-related API calls.
 * Automatically attaches the JWT token for authenticated requests.
 */
class GoalService {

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

    /** Get all goals for logged-in user */
    async getAll() {
        return this.request('/goals/user');
    }

    /** Get a single goal by ID */
    async getById(id) {
        return this.request(`/goals/${id}`);
    }

    /** Create a new goal */
    async create(goalData) {
        return this.request('/goals', {
            method: 'POST',
            body: JSON.stringify(goalData)
        });
    }

    /** Update an existing goal */
    async update(id, goalData) {
        return this.request(`/goals/${id}`, {
            method: 'PUT',
            body: JSON.stringify(goalData)
        });
    }

    /** Delete a goal */
    async delete(id) {
        return this.request(`/goals/${id}`, {
            method: 'DELETE'
        });
    }

    /** Search goals by title */
    async search(query) {
        return this.request(`/goals/search?q=${encodeURIComponent(query)}`);
    }
}

// Export singleton instance
export const goalService = new GoalService();
// Base URL for all goal-related API calls
const API_BASE_URL = 'http://localhost:4000/api';

/**
 * BudgetService
 * -------------
 * Handles all budget-related API calls for the logged-in user.
 * Automatically attaches the JWT token and uses a shared request() helper.
 */
class BudgetService {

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

    /**
     * Get all budgets for logged-in user
     * Optional: filter by month (format: "YYYY-MM")
     */
    async getAll(month = null) {
        let url = '/budgets/user';
        if (month) url += `?month=${month}`;
        return this.request(url);
    }

    /** Get one budget by ID */
    async getById(id) {
        return this.request(`/budgets/${id}`);
    }

    /** Create a new budget */
    async create(budgetData) {
        return this.request('/budgets', {
            method: 'POST',
            body: JSON.stringify(budgetData)
        });
    }

    /** Update budget by ID */
    async update(id, budgetData) {
        return this.request(`/budgets/${id}`, {
            method: 'PUT',
            body: JSON.stringify(budgetData)
        });
    }

    /** Delete a budget by ID */
    async delete(id) {
        return this.request(`/budgets/${id}`, {
            method: 'DELETE'
        });
    }

    /**
         * Search budgets with optional month filter
         * @param {string} query
         * @param {string} monthDate - "YYYY-MM"
         */
    async search(query, monthDate) {
        return this.request(`/budgets/search?q=${encodeURIComponent(query)}&month=${monthDate}`);
    }
}

// Export singleton instance
export const budgetService = new BudgetService();
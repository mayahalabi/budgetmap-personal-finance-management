// Base URL for all category-related API calls
const API_BASE_URL = 'http://localhost:4000/api';

/**
 * CategoryService
 * ---------------
 * Handles all category-related API calls.
 * Automatically attaches the JWT token and uses a reusable request() helper.
 */
class CategoryService {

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

    /** Get all categories for logged-in user */
    async getAll() {
        return this.request('/categories/user');
    }

    /** Get one category by ID */
    async getById(id) {
        return this.request(`/categories/${id}`);
    }

    /** Create a new category */
    async create(categoryData) {
        return this.request('/categories', {
            method: 'POST',
            body: JSON.stringify(categoryData)
        });
    }

    /** Update category by ID */
    async update(id, categoryData) {
        return this.request(`/categories/${id}`, {
            method: 'PUT',
            body: JSON.stringify(categoryData)
        });
    }

    /** Delete a category by ID */
    async delete(id) {
        return this.request(`/categories/${id}`, {
            method: 'DELETE'
        });
    }

    /** Search categories by name */
    async search(query) {
        return this.request(`/categories/search?q=${encodeURIComponent(query)}`);
    }
}

// Export singleton instance
export const categoryService = new CategoryService();
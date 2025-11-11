// Base URL for all transaction-related API calls
const API_BASE_URL = 'http://localhost:4000/api';

/**
 * TransactionService
 * ------------------
 * Handles all transaction-related API calls.
 * Automatically includes auth token and JSON headers.
 */
class TransactionService {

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


    /** Get logged-in user's transactions */
    async getAll() {
        return this.request('/transactions/user');
    }

    /** Get one transaction by ID */
    async getById(id) {
        return this.request(`/transactions/${id}`);
    }

    /** Create a new transaction */
    async create(transactionData) {
        return this.request('/transactions', {
            method: 'POST',
            body: JSON.stringify(transactionData)
        });
    }

    /** Update an existing transaction */
    async update(id, transactionData) {
        return this.request(`/transactions/${id}`, {
            method: 'PUT',
            body: JSON.stringify(transactionData)
        });
    }

    /** Delete a transaction */
    async delete(id) {
        return this.request(`/transactions/${id}`, {
            method: 'DELETE'
        });
    }

    /** Search transactions */
    async search(query) {
        return this.request(`/transactions/search?q=${encodeURIComponent(query)}`);
    }

    async getSpendingByCategory() {
        return this.request('/transactions/spending-by-category');
    }
}

// Export singleton instance
export const transactionService = new TransactionService();
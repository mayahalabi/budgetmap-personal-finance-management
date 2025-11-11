// Base path for all authentication routes in the backend
const API_BASE_URL = 'http://localhost:4000/api/auth';

/**
 * LoginService
 * ------------
 * Handles all login-related requests from the frontend to the backend.
 * Uses a reusable `request()` helper to standardize API calls.
 */
class LoginService {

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

        // Build request config
        const config = {
            headers: {
                'Content-Type': 'application/json', // backend expects JSON
                ...options.headers, // allow custom headers
            },
            ...options, // spread method, body, etc.
        };

        try {

            // Build and send full request
            const response = await fetch(`${API_BASE_URL}${url}`, config);

            // If backend returns 4xx or 5xx
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));

                // Backend validation error messages
                if (errorData.errors?.length) {
                    throw new Error(errorData.errors[0].msg);
                }
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }

            // No body returned (204 No Content)
            if (response.status === 204) return null;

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
     * login(credentials)
     * ------------------
     * Sends login data to the backend.
     *
     * @param {object} credentials - { email, password }
     * @returns {Promise<object>} Backend response containing user + token
     */
    async login(credentials) {
        return this.request('/login', {
            method: 'POST',
            body: JSON.stringify(credentials), // convert object → JSON
        });
    }

}

// Export singleton instance
export default new LoginService();

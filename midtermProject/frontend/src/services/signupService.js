// Base path for all authentication routes in the backend
const API_BASE_URL = 'http://localhost:4000/api/auth';

/**
 * SignUpService
 * --------------
 * Handles communication with the backend for user registration.
 * Sends POST requests to /api/auth/register.
 */
class SignUpService {

    /**
     * Sends an HTTP request to the backend.
     *
     * @param {string} url - API endpoint (ex: "/signup")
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
     * signup()
     * --------
     * Sends registration data to the backend.
     *
     * @param {object} credentials - { first_name, last_name, email, password, avatar_url }
     */
    async signup(credentials) {
        return this.request('/register', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
    }

}

// Export singleton instance
export const signupService = new SignUpService();
import { useState } from 'react';
import { signupService } from "../services/signUpService";

/**
 * useSignUp Hook
 * --------------
 * Manages user registration on the frontend.
 *
 * Handles:
 *   • sending signup data to backend
 *   • tracking loading/error states
 *   • storing returned user/token in state
 */
export function useSignUp() {

    // State for tracking signup result and UI changes
    const [user, setUser] = useState(null);          // user returned from backend
    const [loading, setLoading] = useState(false);   // loading spinner state
    const [error, setError] = useState(null);        // error message
    const [token, setToken] = useState(null);        // token from backend

    /**
     * signup()
     * --------
     * Sends registration data to backend using signupService.
     *
     * @param {object} credentials - user input data
     * @returns {Promise<object>} Backend signup response
     */
    const signup = async (credentials) => {
        setLoading(true);
        setError(null);
        try {

            // Call backend API
            const response = await signupService.signup(credentials);

            // Update hook state with successful result
            setUser(response.user);
            setToken(response.token);

            return response;

        } catch (err) {
            // Show error message
            setError(err.message);
            throw err;
        } finally {
            // Stop loading no matter what happens
            setLoading(false);
        }

    }

    // Expose data + signup function to components
    return {
        user,
        loading,
        error,
        token,
        signup
    }
    
}
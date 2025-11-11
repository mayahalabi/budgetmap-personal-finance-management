import { useState } from "react";
import loginService from "../services/loginService";

/**
 * useLogin Hook
 * -------------
 * Manages the login process in the frontend.
 * Handles:
 *   • sending login data to the backend
 *   • storing user & token in state
 *   • saving auth data to localStorage
 *   • exposing loading/error states to the UI
 */

export function useLogin() {
    
    // React state: user info, API status, token, and errors
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [token, setToken] = useState(null);

    /**
     * login(credentials)
     * ------------------
     * Sends login request, handles response, and saves user data.
     *
     * @param {object} credentials - { email, password }
     * @returns {Promise<object>} Backend login response
     *
     * Saves data to localStorage for session persistence.
     */
    const login = async (credentials) => {

        setLoading(true);
        setError(null);

        try {

            // Send login request to backend and wait for response.
            const response = await loginService.login(credentials);
            const { user, token } = response;

            // Update state
            setUser(user);
            setToken(token);

            // Persist session in browser
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));
            localStorage.setItem("user_id", user.user_id);

            return response;

        } catch (err) {
            setError(err.message || "Login failed");
            throw err;
        } finally {
            setLoading(false);
        }

    };

    // Expose data + login function to components
    return {
        user,
        loading,
        error,
        token,
        login
    };

}

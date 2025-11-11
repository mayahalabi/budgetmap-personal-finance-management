import { useState, useEffect, useCallback } from "react";
import { userService } from "../services/userService";

/**
 * useUser Hook
 * ------------
 * Loads and manages the current logged-in user's data.
 * Handles:
 *   • fetching the user from backend using their stored ID
 *   • storing user in React state
 *   • exposing loading + error states
 *   • providing a reusable fetchUser() function
 */
export function useUser() {

    // React state: current user, loading indicator, error message
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * fetchUser()
     * -----------
     * Loads the current user from backend using the user_id stored
     * in localStorage (set after login).
     *
     * Wrapped in useCallback so it can be used safely inside useEffect.
     */
    const fetchUser = useCallback(async () => {
        const userId = localStorage.getItem("user_id");
        if (!userId) return; // no logged-in user

        setLoading(true);
        setError(null);

        try {

            // Call backend: GET /api/users/:id
            const data = await userService.getById(userId);
            setUser(data); // update state

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }

    }, []);

    /**
     * On mount: automatically load the current user once.
     */
    useEffect(() => {
        fetchUser();
    }, [fetchUser]);

    // Expose user, fetchUser function, and loading/error states
    return { user, loading, error, fetchUser };

}

import { useState, useEffect } from "react";
import { settingsService } from "../services/settingsService.js";
import { toast } from "react-toastify";

/**
 * useSettings Hook
 * ----------------
 * Manages the user settings page (Profile + Password update).
 *
 * Responsibilities:
 *   • Load the logged-in user's profile
 *   • Update user profile (name, avatar, email…)
 *   • Change user password
 *   • Expose loading/error states
 */
export function useSettings() {

    // React state: user profile, loading indicator, error message
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Get logged-in user_id from localStorage
    const userId = localStorage.getItem("user_id");

    /**
     * Load user profile on mount
     * --------------------------
     * Calls GET /users/:id to fetch user data.
     */
    useEffect(() => {
        if (!userId) return;

        const load = async () => {
            setLoading(true);
            try {

                // call backend
                const data = await settingsService.getProfile(userId);

                setUser(data);
                setError(null);

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        load();

    }, [userId]);

    /**
     * updateUser()
     * ------------
     * Update the user’s profile information.
     * Calls PUT /users/:id.
     */
    const updateUser = async (profileData) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const updated = await settingsService.updateProfile(userId, profileData);

            // merge updated fields into user state
            setUser(prev => ({ ...prev, ...updated }));
            toast.success("Profile updated!");

        } catch (err) {
            setError(err.message);
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    /**
     * updatePassword()
     * ----------------
     * Change the user’s password.
     * Calls PUT /auth/change-password.
     */
    const updatePassword = async ({ oldPassword, newPassword }) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const res = await settingsService.changePassword({ oldPassword, newPassword });
            toast.success(res.message || "Password updated successfully!");

        } catch (err) {
            setError(err.message);
            toast.error(err.message);
            throw err; // allow component to handle form errors
        } finally {
            setLoading(false);
        }
    };

    // Expose everything the component needs
    return { user, updateUser, updatePassword, loading, error };
}

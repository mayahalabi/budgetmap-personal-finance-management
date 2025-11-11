import { useState, useEffect, useCallback } from 'react';
import { goalService } from '../services/goalService';

/**
 * useGoals Hook
 * -------------
 * Manages all goal-related operations in the frontend.
 *
 * Responsibilities:
 *   • Load logged-in user's goals
 *   • Create, update, delete goals
 *   • Search goals
 *   • Track loading/error states
 */
export function useGoals() {

    // React state: goals list, loading indicator, error message
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * fetchGoals()
     * ------------
     * Loads all goals for the logged-in user.
     * Calls GET /goals/user.
     */
    const fetchGoals = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const data = await goalService.getAll();
            setGoals(data); // update state

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * createGoal()
     * ------------
     * Creates a new goal.
     * Calls POST /goals.
     */
    const createGoal = useCallback(async (goalData) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const newGoal = await goalService.create(goalData);

            // Add new item to top of list
            setGoals(prev => [newGoal, ...prev]);

            return newGoal;

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * updateGoal()
     * ------------
     * Updates an existing goal.
     * Calls PUT /goals/:id.
     */
    const updateGoal = useCallback(async (id, goalData) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const updatedGoal = await goalService.update(id, goalData);

            // Replace the updated item in the list
            setGoals(prev => prev.map(goal =>
                goalData.goal_id === id ? updatedGoal : goal
            ));

            return updatedGoal;

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * deleteGoal()
     * -------------
     * Deletes a goal.
     * Calls DELETE /goals/:id.
     */
    const deleteGoal = useCallback(async (id) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            await goalService.delete(id);

            // remove from state
            setGoals(prev => prev.filter(goal => goal.goal_id !== id));

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }

    }, []);

    /**
     * searchGoals()
     * -------------
     * Searches goals by text.
     * Calls GET /goals/search?q=...
     */
    const searchGoals = useCallback(async (query) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const data = await goalService.search(query);

            setGoals(data);// update state

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }

    }, []);

    /** Reset error message (useful for closing modals / forms) */
    const clearError = useCallback(() => {
        setError(null);
    }, []);

    /**
     * On mount: load all goals once.
     */
    useEffect(() => {
        fetchGoals();
    }, [fetchGoals]);

    // Expose everything the component needs
    return {
        goals,
        loading,
        error,
        fetchGoals,
        createGoal,
        updateGoal,
        deleteGoal,
        searchGoals,
        clearError
    };

}
import { useState, useEffect, useCallback } from 'react';
import { budgetService } from '../services/budgetService';

/**
 * useBudgets Hook
 * ---------------
 * Handles all budget-related logic in the frontend.
 *
 * Provides:
 *   • loading budgets (optionally by month)
 *   • creating, updating, deleting budgets
 *   • searching budgets
 *   • loading/error states
 *   • clearError() helper
 */
export function useBudgets() {

    // React state: budgets list, loading indicator, and error
    const [budgets, setBudgets] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * fetchBudgets(month)
     * -------------------
     * Loads all budgets for the logged-in user.
     * Optionally filters by month (YYYY-MM).
     */
    const fetchBudgets = useCallback(async (month = null) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const data = await budgetService.getAll(month);
            setBudgets(data); // update state with fetched budgets

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }

    }, []);


    /**
     * createBudget(data)
     * ------------------
     * Sends a POST request to backend and adds the budget to UI.
     */
    const createBudget = useCallback(async (budgetData) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const newBudget = await budgetService.create(budgetData);

            // Add new budget at the top of the list
            setBudgets(prev => [newBudget, ...prev]);

            return newBudget;

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }

    }, []);

    /**
     * updateBudget(id, data)
     * ----------------------
     * Updates a specific budget, then replaces it in state.
     */
    const updateBudget = useCallback(async (id, budgetData) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const updatedBudget = await budgetService.update(id, budgetData);

            setBudgets(prev => prev.map(budget =>
                budget.budget_id === id ? updatedBudget : budget
            ));

            return updatedBudget;

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }

    }, []);

    /**
     * deleteBudget(id)
     * ----------------
     * Deletes a budget from backend + removes from UI list.
     */
    const deleteBudget = useCallback(async (id) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            await budgetService.delete(id);

            // Remove deleted budget from state
            setBudgets(prev => prev.filter(budget => budget.budget_id !== id));

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }

    }, []);

    /**
     * searchBudgets(query, month)
     * ---------------------------
     * Searches budgets by text + optional month filter.
     */
    const searchBudgets = useCallback(async (query, monthDate) => {
        setLoading(true);
        setError(null);

        try {
            const data = await budgetService.search(query, monthDate);
            setBudgets(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    /** Reset error manually */
    const clearError = useCallback(() => {
        setError(null);
    }, []);

    /**
     * On mount: load all budgets once.
     */
    useEffect(() => {
        fetchBudgets();
    }, [fetchBudgets]);

    // Expose everything the component needs
    return {
        budgets,
        loading,
        error,
        fetchBudgets,
        createBudget,
        updateBudget,
        deleteBudget,
        searchBudgets,
        clearError
    };

}
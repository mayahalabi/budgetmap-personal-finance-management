import { useState, useEffect, useCallback } from 'react';
import { categoryService } from '../services/categoryService';

/**
 * useCategories Hook
 * ------------------
 * Handles all category-related logic in the frontend.
 * 
 * Provides:
 *   • loading all categories on mount
 *   • creating, updating, deleting categories
 *   • searching categories
 *   • loading/error states
 *   • clearError() helper
 */
export function useCategories() {

    // React state: categories list, loading indicator, error message
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * fetchCategories()
     * -----------------
     * Loads all categories for the logged-in user.
     * Uses the token directly because this route
     * is protected by the backend.
     */
    const fetchCategories = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {

            // Call backend
            const data = await categoryService.getAll();
            setCategories(data); // update state

        } catch (err) {
            console.error("Category fetch error:", err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * createCategory(data)
     * --------------------
     * Adds a new category and updates the UI instantly.
     */
    const createCategory = useCallback(async (categoryData) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const newCategory = await categoryService.create(categoryData);

            // Add new category at the top
            setCategories(prev => [newCategory, ...prev]);

            return newCategory;

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }

    }, []);

    /**
     * updateCategory(id, data)
     * ------------------------
     * Updates an existing category and syncs UI.
     */
    const updateCategory = useCallback(async (id, categoryData) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const updatedCategory = await categoryService.update(id, categoryData);

            // Replace the updated item in the list
            setCategories(prev => prev.map(category =>
                category.category_id === id ? updatedCategory : category
            ));

            return updatedCategory;

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }

    }, []);

    /**
     * deleteCategory(id)
     * ------------------
     * Removes a category from backend + UI.
     */
    const deleteCategory = useCallback(async (id) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            await categoryService.delete(id);

            // Remove from UI
            setCategories(prev => prev.filter(category => category.category_id !== id));

        } catch (err) {
            // setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * searchCategories(query)
     * -----------------------
     * Finds categories matching the search text.
     */
    const searchCategories = useCallback(async (query) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const data = await categoryService.search(query);
            setCategories(data); // update state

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
     * On mount: load all transactions once.
     */
    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    // Expose everything the component needs
    return {
        categories,
        loading,
        error,
        fetchCategories,
        createCategory,
        updateCategory,
        deleteCategory,
        searchCategories,
        clearError
    };

}
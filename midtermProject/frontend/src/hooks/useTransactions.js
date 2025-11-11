import { useState, useEffect, useCallback } from 'react';
import { transactionService } from '../services/transactionService';

/**
 * useTransactions Hook
 * --------------------
 * Manages all transaction-related operations in the frontend.
 * Handles:
 *   • loading all transactions for logged-in user
 *   • creating, updating, and deleting transactions
 *   • searching transactions
 *   • exposing loading + error states
 *   • storing transactions in React state
 */
export function useTransactions() {

    // React state: list of transactions, loading indicator, and error message
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * fetchTransactions()
     * -------------------
     * Loads all transactions of the logged-in user.
     * Calls GET /transactions/user.
     */
    const fetchTransactions = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {

            // Call backend
            const data = await transactionService.getAll();
            setTransactions(data); // update state

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }

    }, []);

    /**
     * createTransaction()
     * --------------------
     * Creates a new transaction.
     * Calls POST /transactions.
     * Updates the state immediately (UI feels instant).
     */
    const createTransaction = useCallback(async (transactionData) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const newTransaction = await transactionService.create(transactionData);

            // Add new item to top of list
            setTransactions(prev => [newTransaction, ...prev]);

            return newTransaction;

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * updateTransaction()
     * --------------------
     * Edits an existing transaction.
     * Calls PUT /transactions/:id.
     */
    const updateTransaction = useCallback(async (id, transactionData) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const updatedTransaction = await transactionService.update(id, transactionData);

            // Replace the updated item in the list
            setTransactions(prev => prev.map(transaction =>
                transaction.transaction_id === id ? updatedTransaction : transaction
            ));

            return updatedTransaction;

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * deleteTransaction()
     * --------------------
     * Removes a transaction by ID.
     * Calls DELETE /transactions/:id.
     */
    const deleteTransaction = useCallback(async (id) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            await transactionService.delete(id);

            // Remove from local state
            setTransactions(prev => prev.filter(transaction => transaction.transaction_id !== id));

        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * searchTransactions()
     * ---------------------
     * Searches user's transactions by a query string.
     * Calls GET /transactions/search?q=...
     */
    const searchTransactions = useCallback(async (query) => {
        setLoading(true);
        setError(null);

        try {

            // call backend
            const data = await transactionService.search(query);

            setTransactions(data); // update state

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
        fetchTransactions();
    }, [fetchTransactions]);

    // Expose everything the component needs
    return {
        transactions,
        loading,
        error,
        fetchTransactions,
        createTransaction,
        updateTransaction,
        deleteTransaction,
        searchTransactions,
        clearError
    };

}
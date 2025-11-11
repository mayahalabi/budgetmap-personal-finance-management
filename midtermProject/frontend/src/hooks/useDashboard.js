// hooks/useDashboard.js
import { useEffect, useState } from "react";

/**
 * useDashboard Hook
 * -----------------
 * Loads all dashboard data from the backend and provides:
 *   • summary stats (income, expenses, remaining budget)
 *   • spending by category
 *   • monthly income vs expense graph data
 *   • user goals
 *   • loading + error states
 */
export function useDashboard() {

    // React state: full dashboard dataset
    const [data, setData] = useState({
        summary: { totalIncome: 0, totalExpense: 0, remainingBudget: 0 },
        spendingByCategory: [],
        incomeVsExpenses: [],
        goals: [],
    });

    const [loading, setLoading] = useState(true); // show loader initially
    const [error, setError] = useState(null); // store any error message

    /**
     * Fetch dashboard data on component mount.
     * Calls GET /api/dashboard with Authorization header.
     */
    useEffect(() => {
        async function fetchDashboard() {
            try {

                // Load token from localStorage
                const token = localStorage.getItem("token"); // we'll come back to this in Part 2

                const res = await fetch("http://localhost:4000/api/dashboard", {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`, // backend uses token to identify user
                    },
                });

                // Handle failed responses
                if (!res.ok) {
                    const text = await res.text();
                    throw new Error(`Failed to fetch dashboard data (${res.status}): ${text}`);
                }

                // Expected backend format: { success: true, data: {...} }
                const json = await res.json();
                setData(json.data);

            } catch (err) {
                setError(err.message); // display error to UI
            } finally {
                setLoading(false); // hide loader
            }
        }

        fetchDashboard();

    }, []);

    // Expose data + loading/error states to dashboard page
    return { data, loading, error };

}

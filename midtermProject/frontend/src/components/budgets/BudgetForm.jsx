import React, { useState, useEffect } from 'react';
import { useCategories } from "../../hooks/useCategories";

/**
 * BudgetForm
 * ----------
 * Form for creating or editing a monthly budget.
 *
 * Features:
 *   • Loads categories from backend
 *   • Pre-fills data when editing
 *   • Validates inputs (category, amount, month)
 *   • Calls onSubmit(formData) with normalized month format
 *
 * Props:
 *   - budget: existing budget (optional)
 *   - onSubmit: handler for form submission
 *   - onCancel: handler when cancel is clicked
 *   - loading: disables inputs/buttons during API calls
 */

export function BudgetForm({ budget, onSubmit, onCancel, loading = false }) {

    const { categories, fetchCategories, loading: categoriesLoading } = useCategories();

    const [formData, setFormData] = useState({
        category_id: "",
        limit_amount: "",
        month: new Date().toISOString().slice(0, 7) // "YYYY-MM"
    });

    const [errors, setErrors] = useState({});

    // Load budget data in edit mode
    useEffect(() => {
        if (budget) {
            setFormData({
                category_id: budget.category_id?.toString() || "",
                limit_amount: budget.limit_amount || "",
                month: budget.month ? budget.month.slice(0, 7) : new Date().toISOString().slice(0, 7)
            });
        }
    }, [budget]);

    // Load categories when component mounts
    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    // Handle input updates
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    // Validate inputs before submit
    const validateForm = () => {
        const newErrors = {};
        if (!formData.category_id) newErrors.category_id = "Category is required";
        if (!formData.limit_amount || formData.limit_amount <= 0)
            newErrors.limit_amount = "Budget limit must be greater than 0";
        if (!formData.month) newErrors.month = "Month is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Submit handler
    const handleSubmit = (e) => {
        e.preventDefault();

        if (validateForm()) {
            const payload = {
                ...formData,
                month: formData.month + "-01" // Convert "YYYY-MM" → "YYYY-MM-01"
            };
            onSubmit(payload);
        }
    };

    return (
        <form className="budget-form" onSubmit={handleSubmit} style={styles.form}>

            {/* Category */}
            <div style={styles.field}>
                <label style={styles.label}>Category *</label>
                <select
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleChange}
                    style={styles.select}
                    disabled={loading}
                >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                        <option key={cat.category_id} value={cat.category_id}>
                            {cat.name}
                        </option>
                    ))}
                </select>
                {errors.category_id && <p style={styles.error}>{errors.category_id}</p>}
            </div>

            {/* Limit Amount */}
            <div style={styles.field}>
                <label style={styles.label}>Budget Limit *</label>
                <input
                    type="number"
                    name="limit_amount"
                    value={formData.limit_amount}
                    onChange={handleChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    style={styles.input}
                    disabled={loading}
                />
                {errors.limit_amount && <p style={styles.error}>{errors.limit_amount}</p>}
            </div>

            {/* Month */}
            <div style={styles.field}>
                <label style={styles.label}>Month *</label>
                <input
                    type="month"
                    name="month"
                    value={formData.month}
                    onChange={handleChange}
                    style={styles.input}
                    disabled={loading}
                />
                {errors.month && <p style={styles.error}>{errors.month}</p>}
            </div>

            {/* Buttons */}
            <div style={styles.actions}>
                <button type="submit" disabled={loading} style={styles.submitButton}>
                    {loading ? "Saving..." : budget ? "Update Budget" : "Add Budget"}
                </button>
                <button type="button" onClick={onCancel} style={styles.cancelButton}>
                    Cancel
                </button>
            </div>
        </form>
    );
}

const styles = {
    form: { display: "flex", flexDirection: "column", gap: "14px", padding: "10px 0" },
    field: { display: "flex", flexDirection: "column" },
    label: { fontWeight: "600", marginBottom: "4px" },
    input: {
        padding: "10px 12px",
        borderRadius: "6px",
        border: "1.5px solid #d0d0d0",
        fontSize: "1rem",
        outline: "none",
    },
    select: {
        padding: "10px 12px",
        borderRadius: "6px",
        border: "1.5px solid #d0d0d0",
        fontSize: "1rem",
        outline: "none",
    },
    actions: {
        display: "flex",
        justifyContent: "flex-end",
        gap: "8px",
        marginTop: "10px",
    },
    submitButton: {
        backgroundColor: "#3b82f6",
        color: "white",
        padding: "8px 16px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
    },
    cancelButton: {
        backgroundColor: "#9ca3af",
        color: "white",
        padding: "8px 16px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
    },
    error: { color: "red", fontSize: "0.85rem" },
};

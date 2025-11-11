import React, { useState, useEffect } from 'react';
import { useCategories } from "../../hooks/useCategories";

/**
 * TransactionForm
 * ---------------
 * Handles creating or editing a transaction.
 *
 * Features:
 *   • Loads existing transaction when editing
 *   • Fetches category list from backend
 *   • Validates user input
 *   • Calls onSubmit(formData) when valid
 *
 * Props:
 *   - transaction: existing tx for edit mode (optional)
 *   - onSubmit: callback when form is submitted
 *   - onCancel: cancel handler
 *   - loading: disables buttons during API call
 */
export function TransactionForm({ transaction, onSubmit, onCancel, loading = false }) {

    const { categories, fetchCategories, loading: categoriesLoading } = useCategories();

    // Form fields
    const [formData, setFormData] = useState({
        description: '',
        type: 'expense',
        amount: '',
        category_id: ''
    });


    const [errors, setErrors] = useState({});

    // Load existing transaction when editing
    useEffect(() => {
        if (transaction) {
            setFormData({
                description: transaction.description || '',
                type: transaction.type || 'expense',
                amount: transaction.amount || '',
                category_id: transaction.category_id || '',
            });
        }
    }, [transaction]);

    // Load categories when component mounts
    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);


    /**
     * Updates form field values and clears field-specific errors.
     */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear field-specific error on change
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    /**
     * Validates the form before submitting.
     */
    const validateForm = () => {
        const newErrors = {};

        if (!formData.description.trim()) newErrors.description = 'Description is required';

        if (!formData.amount || isNaN(formData.amount)) {

            newErrors.amount = 'Amount must be a valid number';

        } else if (formData.amount <= 0) {

            newErrors.amount = 'Amount must be greater than 0';

        }

        if (!formData.category_id.toString().trim()) newErrors.category_id = 'Category is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    /**
     * Form submit → validates and sends data to parent.
     */
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            onSubmit(formData);
        }
    };

    return (
        <form className="transaction-form" onSubmit={handleSubmit} style={styles.form}>
            
            {/* Description */}
            <div style={styles.field}>
                <label style={styles.label}>Description *</label>
                <input
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter a short note..."
                    style={styles.input}
                />
                {errors.description && <p style={styles.error}>{errors.description}</p>}
            </div>

            {/* Type */}
            <div style={styles.field}>
                <label style={styles.label}>Type *</label>
                <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    style={styles.select}
                >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
            </div>

            {/* Amount */}
            <div style={styles.field}>
                <label style={styles.label}>Amount *</label>
                <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    style={styles.amountInput}
                />
                {errors.amount && <p style={styles.error}>{errors.amount}</p>}
            </div>

            {/* Category */}
            <div style={styles.field}>
                <label style={styles.label}>Category *</label>
                <select
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleChange}
                    style={styles.select}
                >
                    <option value="">Select category</option>

                    {categories.map(cat => (
                        <option key={cat.category_id} value={cat.category_id}>
                            {cat.name}
                        </option>
                    ))}
                </select>
                {errors.category_id && <p style={styles.error}>{errors.category_id}</p>}
            </div>

            {/* Buttons */}
            <div style={styles.actions}>
                <button
                    type="submit"
                    disabled={loading}
                    style={styles.submitButton}
                >
                    {loading ? "Saving..." : "Save"}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    style={styles.cancelButton}
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

// Styles
const styles = {
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        padding: "10px 0",
    },
    field: {
        display: "flex",
        flexDirection: "column",
    },
    label: {
        fontWeight: "600",
        marginBottom: "4px",
    },
    input: {
        padding: "10px 12px",
        borderRadius: "6px",
        border: "1.5px solid #d0d0d0",
        fontSize: "1rem",
        outline: "none",
        transition: "border-color 0.2s, box-shadow 0.2s",
    },
    amountInput: {
        padding: "10px 12px",
        borderRadius: "6px",
        border: "1.5px solid #d0d0d0",
        fontSize: "1rem",
        outline: "none",
        transition: "border-color 0.2s, box-shadow 0.2s",
        appearance: "textfield",
    },
    select: {
        padding: "10px 12px",
        borderRadius: "6px",
        border: "1.5px solid #d0d0d0",
        fontSize: "1rem",
        outline: "none",
        transition: "border-color 0.2s, box-shadow 0.2s",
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
        fontWeight: 500,
    },
    cancelButton: {
        backgroundColor: "#9ca3af",
        color: "white",
        padding: "8px 16px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontWeight: 500,
    },
    error: {
        color: "red",
        fontSize: "0.85rem",
        marginTop: "2px",
    },
};

export default TransactionForm;

import React, { useState, useEffect } from 'react';

/**
 * CategoryForm
 * ------------
 * Form for creating or editing a category.
 *
 * Features:
 *   • Loads existing category when editing
 *   • Validates required fields
 *   • Calls onSubmit(formData) when valid
 *
 * Props:
 *   - category: existing category for edit mode (optional)
 *   - onSubmit: submit handler
 *   - onCancel: cancel handler
 *   - loading: disables inputs/buttons during API calls
 */

export function CategoryForm({ category, onSubmit, onCancel, loading = false }) {

    // Form state
    const [formData, setFormData] = useState({ name: '' });
    const [errors, setErrors] = useState({});

    // Load category into form when editing
    useEffect(() => {
        if (category) {
            setFormData({
                name: category.name || '',
            });
        }
    }, [category]);

    // Update form fields
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when field changes
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    // Validate required fields
    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) newErrors.name = 'Category name is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Submit handler
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            onSubmit(formData);
        }
    };

    return (
        <form className="category-form" onSubmit={handleSubmit} style={styles.form}>

            {/* Category Name */}
            <div style={styles.field}>
                <label style={styles.label}>Category Name *</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Groceries"
                    style={styles.input}
                    disabled={loading}
                />
                {errors.name && <p style={styles.error}>{errors.name}</p>}
            </div>

            {/* Buttons */}
            <div style={styles.actions}>
                <button type="submit" disabled={loading} style={styles.submitButton}>
                    {loading ? "Saving..." : category ? "Update Category" : "Add Category"}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    style={styles.cancelButton}
                    disabled={loading}
                >
                    Cancel
                </button>
            </div>
        </form>
    );
}

// Styles
const styles = {
    form: { display: "flex", flexDirection: "column", gap: "14px", padding: "10px 0" },
    field: { display: "flex", flexDirection: "column" },
    label: { fontWeight: "600", marginBottom: "4px" },
    input: {
        padding: "10px 12px",
        borderRadius: "6px",
        border: "1.5px solid #d0d0d0",
        fontSize: "1rem",
    },
    actions: { display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "10px" },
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

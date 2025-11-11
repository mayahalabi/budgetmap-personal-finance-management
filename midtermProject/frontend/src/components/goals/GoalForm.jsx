import React, { useState, useEffect } from "react";

/**
 * GoalForm
 * --------
 * Handles creating or editing a financial goal.
 *
 * Features:
 *   • Loads goal data when editing
 *   • Validates form fields (title, amount, date)
 *   • Calls onSubmit(formData) when valid
 *
 * Props:
 *   - goal: existing goal (edit mode)
 *   - onSubmit: callback when form is submitted
 *   - onCancel: close form
 *   - loading: disables inputs + button
 */

export function GoalForm({ goal, onSubmit, onCancel, loading = false }) {

  // Local form state
  const [formData, setFormData] = useState({
    title: "",
    target_amount: "",
    current_amount: 0,
    target_date: "",
  });

  const [errors, setErrors] = useState({});

  // Load existing goal when editing
  useEffect(() => {
    if (goal) {
      setFormData({
        title: goal.title || "",
        target_amount: goal.target_amount || "",
        current_amount: goal.current_amount || "",
        target_date: goal.target_date
          ? goal.target_date.slice(0, 10)
          : new Date().toISOString().slice(0, 10),
      });
    }
  }, [goal]);

  // Generic input handler
  const handleChange = (e) => {

    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field-specific error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }

  };

  // Form validation logic
  const validateForm = () => {

    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";

    if (!formData.target_amount || formData.target_amount <= 0)
      newErrors.target_amount = "Target amount must be greater than 0";

    if (!formData.target_date) newErrors.target_date = "Target date is required";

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
    <form className="goal-form" onSubmit={handleSubmit} style={styles.form}>

      {/* Goal Title */}
      <div style={styles.field}>
        <label style={styles.label}>Goal Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter your goal title"
          style={styles.input}
          disabled={loading}
        />
        {errors.title && <p style={styles.error}>{errors.title}</p>}
      </div>

      {/* Target Amount */}
      <div style={styles.field}>
        <label style={styles.label}>Target Amount *</label>
        <input
          type="number"
          name="target_amount"
          value={formData.target_amount}
          onChange={handleChange}
          placeholder="0.00"
          step="0.01"
          min="0"
          style={styles.input}
          disabled={loading}
        />
        {errors.target_amount && (
          <p style={styles.error}>{errors.target_amount}</p>
        )}
      </div>

      {/* Current Amount */}
      <div style={styles.field}>
        <label style={styles.label}>Current Amount</label>
        <input
          type="number"
          name="current_amount"
          value={formData.current_amount}
          onChange={handleChange}
          placeholder="0.00"
          step="0.01"
          min="0"
          style={styles.input}
          disabled={loading}
        />
      </div>

      {/* Target Date */}
      <div style={styles.field}>
        <label style={styles.label}>Target Date *</label>
        <input
          type="date"
          name="target_date"
          value={formData.target_date}
          onChange={handleChange}
          style={styles.input}
          disabled={loading}
        />
        {errors.target_date && <p style={styles.error}>{errors.target_date}</p>}
      </div>

      {/* Buttons */}
      <div style={styles.actions}>
        <button type="submit" disabled={loading} style={styles.submitButton}>
          {loading ? "Saving..." : goal ? "Update Goal" : "Add Goal"}
        </button>
        <button type="button" onClick={onCancel} style={styles.cancelButton}>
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
  field: { display: "flex", flexDirection: "column" },
  label: { fontWeight: "600", marginBottom: "4px" },
  input: {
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

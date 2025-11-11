import React from "react";
import { formatCurrency } from "../../utils/helpers";

/**
 * BudgetTable
 * -----------
 * Displays a list of budgets in a table format.
 *
 * Shows:
 *   • category name
 *   • budget limit
 *   • spent amount
 *   • remaining amount
 *   • progress bar (% of budget used)
 *
 * Props:
 *   - budgets: array of budget objects
 *   - onEdit: called when Edit button is clicked
 *   - onDelete: called when Delete button is clicked
 */

export default function BudgetTable({ budgets, onEdit, onDelete }) {

    // No data case
    if (!budgets || budgets.length === 0) {
        return <p>No budgets found.</p>;
    }

    return (
        <table className="table">
            <thead>
                <tr>
                    <th>Category</th>
                    <th>Budget</th>
                    <th>Spent</th>
                    <th>Remaining</th>
                    <th>Progress</th>
                    <th style={styles.actionsCol}>Actions</th>
                </tr>
            </thead>

            <tbody>
                {budgets.map((b) => (
                    <tr key={b.budget_id}>
                        <td>{b.category}</td>
                        <td>{formatCurrency(b.limit_amount)}</td>
                        <td>{formatCurrency(b.spent)}</td>
                        <td>{formatCurrency(b.remaining)}</td>

                        {/* Progress Bar */}
                        <td>
                            <div style={styles.progressContainer}>
                                <div
                                    style={{
                                        ...styles.progressBar,
                                        width: `${b.progress || 0}%`,
                                        backgroundColor:
                                            b.progress > 80
                                                ? "#ef4444" // red (overspending)
                                                : b.progress > 50
                                                    ? "#facc15" // yellow (moderate spending)
                                                    : "#22c55e", // green (safe)
                                    }}
                                ></div>
                            </div>
                            <span style={{ marginLeft: "8px" }}>
                                {Math.round(b.progress || 0)}%
                            </span>
                        </td>

                        {/* Actions */}
                        <td style={styles.actionsCol}>
                            <button
                                onClick={() => onEdit(b)}
                                style={styles.editButton}
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => onDelete(b.budget_id)}
                                style={styles.deleteButton}
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

// Styles
const styles = {
    progressContainer: {
        width: "100px",
        height: "6px",
        backgroundColor: "#e5e7eb",
        borderRadius: "5px",
        overflow: "hidden",
        display: "inline-block",
        marginRight: "8px",
        verticalAlign: "middle",
    },
    progressBar: {
        height: "100%",
        borderRadius: "5px",
        transition: "width 0.3s ease",
    },

    editButton: {
        backgroundColor: "#86efac",
        color: "#065f46",
        border: "none",
        borderRadius: "8px",
        padding: "6px 14px",
        marginRight: "6px",
        fontWeight: 500,
        transition: "0.2s",
        cursor: "pointer",
    },
    deleteButton: {
        backgroundColor: "#fca5a5",
        color: "#7f1d1d",
        border: "none",
        borderRadius: "8px",
        padding: "6px 14px",
        fontWeight: 500,
        transition: "0.2s",
        cursor: "pointer",
    },
};

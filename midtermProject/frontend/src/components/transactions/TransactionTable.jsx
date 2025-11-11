import React from "react";
import { formatCurrency } from "../../utils/helpers";

/**
 * TransactionTable
 * ----------------
 * Displays a list of transactions in a table.
 * Shows:
 *   • transaction type, description, category, amount, date
 * Provides:
 *   • Edit button  → calls onEdit(transaction)
 *   • Delete button → calls onDelete(transaction_id)
 *
 * Props:
 *   - transactions: Array of transaction objects
 *   - onEdit: callback when Edit is clicked
 *   - onDelete: callback when Delete is clicked
 */
export default function TransactionTable({ transactions, onEdit, onDelete }) {

    // If no transactions found
    if (!transactions || transactions.length === 0) {
        return <p>No transactions found.</p>;
    }

    return (
        <div>
            <table className="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Type</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Amount</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {transactions.map((tx) => (
                        <tr key={tx.transaction_id}>
                            <td>{tx.transaction_id}</td>

                            {/* Type colored: green = income, red = expense */}
                            <td
                                style={{
                                    color: tx.type === "income" ? "green" : "red",
                                    fontWeight: "bold",
                                }}
                            >
                                {tx.type}
                            </td>

                            <td>{tx.description || "-"}</td>
                            <td>{tx.category_name || "-"}</td>
                            <td>{formatCurrency(tx.amount)}</td>
                            <td>{tx.created_at?.split("T")[0]}</td>

                            <td>
                                <button
                                    onClick={() => onEdit(tx)}
                                    style={styles.editButton}
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => onDelete(tx.transaction_id)}
                                    style={styles.deleteButton}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

// Styles
const styles = {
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


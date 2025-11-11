import React from "react";

/**
 * CategoryTable
 * -------------
 * Displays a table of all categories.
 *
 * Features:
 *   • Lists category ID + name
 *   • Edit and Delete action buttons
 *
 * Props:
 *   - categories: array of categories
 *   - onEdit: handler when user clicks Edit
 *   - onDelete: handler when user clicks Delete
 */

export default function CategoryTable({ categories, onEdit, onDelete }) {

    // If no categories found
    if (!categories || categories.length === 0) {
        return <p>No categories found.</p>;
    }

    return (
        <div>
            <table className="table" style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.idCol}>ID</th>
                        <th style={styles.nameCol}>Name</th>
                        <th style={styles.actionsCol}>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {categories.map((c) => (
                        <tr key={c.category_id}>
                            <td style={styles.idCol}>{c.category_id}</td>
                            <td style={styles.nameCol}>{c.name}</td>
                            <td style={styles.actionsCol}>
                                <button
                                    onClick={() => onEdit(c)}
                                    style={styles.editButton}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => onDelete(c.category_id)}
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

const styles = {
    table: {
        width: "100%",
        borderCollapse: "collapse",
    },
    idCol: {
        width: "15%",
        padding: "10px 12px",
        borderBottom: "1px solid #e5e7eb",
    },
    nameCol: {
        width: "65%",
        padding: "10px 12px",
        borderBottom: "1px solid #e5e7eb",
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

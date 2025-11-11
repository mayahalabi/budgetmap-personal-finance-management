import React from "react";

export default function NotificationList({ notifications }) {

    if (!notifications || notifications.length === 0) {
        return <p>No notifications found.</p>;
    }

    return (
        <div style={styles.listContainer}>
            {notifications.map((n) => (
                <div key={n.notification_id} style={styles.card}>
                    
                    {/* Notification header */}
                    <div style={styles.headerRow}>
                        <span style={styles.typeBadge}>{n.type}</span>
                        <span style={styles.dateText}>
                            {n.created_at?.split("T")[0]}
                        </span>
                    </div>

                    {/* Notification message */}
                    <p style={styles.message}>{n.message}</p>

                </div>
            ))}
        </div>
    );
}

// Styles
const styles = {
    listContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "15px",
    },

    card: {
        background: "#f9fafb",
        padding: "15px",
        borderRadius: "10px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    },

    headerRow: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "8px",
    },

    typeBadge: {
        background: "#e5f8ef",
        color: "#046033",
        fontWeight: "600",
        padding: "4px 10px",
        borderRadius: "6px",
        textTransform: "capitalize",
        fontSize: "0.85rem",
    },

    dateText: {
        color: "#6b7280",
        fontSize: "0.9rem",
    },

    message: {
        margin: "0",
        marginBottom: "12px",
        color: "#111827",
        fontWeight: 500,
    },

    actionRow: {
        display: "flex",
        gap: "10px",
    },

    markReadBtn: {
        backgroundColor: "#86efac",
        color: "#065f46",
        border: "none",
        borderRadius: "6px",
        padding: "6px 12px",
        fontWeight: 500,
        cursor: "pointer",
    },

    deleteBtn: {
        backgroundColor: "#fca5a5",
        color: "#7f1d1d",
        border: "none",
        borderRadius: "6px",
        padding: "6px 12px",
        fontWeight: 500,
        cursor: "pointer",
    },
};

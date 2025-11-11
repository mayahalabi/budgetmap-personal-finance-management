import React from "react";

/**
 * DashboardCard
 * -------------
 * Small reusable card for displaying a single dashboard metric.
 *
 * Props:
 *   - title: label of the metric (e.g. "Total Income")
 *   - value: formatted value to display (e.g. "$2,450.00")
 *
 * Used in the dashboard summary section.
 */

/**
 * Single stat card used in Dashboard summary
 */
export default function DashboardCard({ title, value }) {
    return (
        <div style={styles.card}>
            {/* Label */}
            <p style={styles.title}>{title}</p>

            {/* Value */}
            <h2 style={styles.value}>{value}</h2>
        </div>
    );
}

// Styles
const styles = {
    card: {
        backgroundColor: "#f9fafb",
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        padding: "1.5rem 2rem",
        textAlign: "left",
    },
    title: {
        fontSize: "1rem",
        color: "#6b7280",
        marginBottom: "0.5rem",
    },
    value: {
        fontSize: "1.6rem",
        fontWeight: "600",
        color: "#111827",
    },
};

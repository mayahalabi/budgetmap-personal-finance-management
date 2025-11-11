import React from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
} from "recharts";

/**
 * DashboardChart
 * --------------
 * Reusable bar chart for dashboard analytics.
 *
 * Supports two chart modes:
 *   • Income vs Expenses (monthly comparison)
 *   • Spending by Category (category totals)
 *
 * Props:
 *   - title: chart heading
 *   - label: small description text
 *   - data: array of records returned by backend
 *
 * Chart type is auto-detected based on data shape.
 */

export default function DashboardChart({ title, label, data = [] }) {
    // If the data objects contain "income", it's the monthly Income vs Expense chart
    const isIncomeVsExpense = data?.[0]?.income !== undefined;

    return (
        <div style={styles.wrapper}>
            {/* Chart title + subtitle */}
            <h3 style={styles.title}>{title}</h3>
            <p style={styles.subtitle}>{label}</p>

            {/* If data available, show chart */}
            {data && data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    {isIncomeVsExpense ? (
                        /* Income vs Expense chart */
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="income" fill="#22c55e" name="Income" />
                            <Bar dataKey="expense" fill="#ef4444" name="Expenses" />
                        </BarChart>
                    ) : (
                        /* Spending by Category chart */
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="category" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="total" fill="#3b82f6" name="Spending" />
                        </BarChart>
                    )}
                </ResponsiveContainer>
            ) : (
                /* Empty-state view */
                <div style={styles.empty}>
                    <span>📊 No data available</span>
                </div>
            )}
        </div>
    );
}

// --------------------
// Styles
// --------------------
const styles = {
    wrapper: {
        background: "#f9fafb",
        padding: "1.5rem",
        borderRadius: "0.75rem",
        border: "1px solid #e5e7eb",
        height: "320px",
        display: "flex",
        flexDirection: "column",
    },
    title: {
        fontSize: "1.25rem",
        fontWeight: 600,
        color: "#111827",
    },
    subtitle: {
        color: "#6b7280",
        marginBottom: "1rem",
    },
    empty: {
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#9ca3af",
        border: "1px dashed #d1d5db",
        borderRadius: "0.5rem",
    },
};

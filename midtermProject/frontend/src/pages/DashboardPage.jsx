import React from "react";
import DashboardCard from "../components/dashboard/DashboardCard";
import DashboardChart from "../components/dashboard/DashboardChart";
import { useDashboard } from "../hooks/useDashboard";

export default function DashboardPage() {
    const { data, loading, error } = useDashboard();

    if (loading) return <p style={{ padding: "2rem" }}>Loading dashboard...</p>;
    if (error) return <p style={{ padding: "2rem", color: "red" }}>{error}</p>;

    // ✅ destructure the correct fields from the backend response
    const { summary, spendingByCategory, incomeVsExpenses } = data;

    return (
        <div style={styles.container}>
            {/* Header */}
            <h1 style={styles.title}>Dashboard</h1>
            <p style={styles.subtitle}>Your financial overview at a glance.</p>

            {/* Summary cards */}
            <div style={styles.cardRow}>
                <DashboardCard
                    title="Total Income"
                    value={`$${summary.totalIncome ?? 0}`}
                />
                <DashboardCard
                    title="Total Expenses"
                    value={`$${summary.totalExpense ?? 0}`}
                />
                <DashboardCard
                    title="Remaining Budget"
                    value={`$${summary.remainingBudget ?? 0}`}
                />
            </div>

            {/* Charts section */}
            <div style={styles.chartsRow}>
                <DashboardChart
                    title="Income vs. Expenses"
                    data={incomeVsExpenses}
                    label="This Month"
                />
                <DashboardChart
                    title="Spending by Category"
                    data={spendingByCategory}
                    label="This Month"
                />
            </div>
        </div>
    );
}

const styles = {
    container: {
        padding: "2.5rem 3rem",
        backgroundColor: "#ffffff",
        minHeight: "calc(100vh - 120px)",
    },
    title: {
        fontSize: "2rem",
        fontWeight: "700",
        color: "#111827",
        marginBottom: "0.5rem",
    },
    subtitle: {
        fontSize: "1rem",
        color: "#6b7280",
        marginBottom: "2.5rem",
    },
    cardRow: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2.5rem",
    },
    chartsRow: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "2rem",
    },
};

import React from "react";

export default function AboutUsPage() {
    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <h1 style={styles.title}>About BudgetMap</h1>

                <p style={styles.text}>
                    BudgetMap is a clean and modern budgeting tool designed to help you
                    understand your money without stress. Track your income, expenses,
                    budgets, and categories in one simple place.
                </p>

                <p style={styles.text}>
                    Our focus is clarity. Smooth navigation, clean visuals, and a
                    friendly interface that feels easy from the first click.
                </p>

                <h2 style={styles.subtitle}>What You Can Do</h2>

                <ul style={styles.list}>
                    <li style={styles.listItem}>Create monthly budgets for categories</li>
                    <li style={styles.listItem}>Add and manage transactions</li>
                    <li style={styles.listItem}>Track income vs expenses</li>
                    <li style={styles.listItem}>View charts and visual insights</li>
                    <li style={styles.listItem}>Update your profile and password</li>
                </ul>

                <h2 style={styles.subtitle}>Our Goal</h2>

                <p style={styles.text}>
                    BudgetMap aims to make budgeting feel natural. No clutter, no
                    confusion. Just a simple map that guides you to better financial
                    habits.
                </p>
            </div>
        </div>
    );
}

const styles = {
    page: {
        display: "flex",
        justifyContent: "center",
        padding: "3rem",
        backgroundColor: "#ffffff",
        minHeight: "100vh",
    },
    card: {
        background: "#F3F4F6",
        padding: "2rem",
        borderRadius: "12px",
        maxWidth: "750px",
        width: "100%",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
    },
    title: {
        fontSize: "2rem",
        fontWeight: "700",
        color: "#4ADE80",
        marginBottom: "1rem",
        textAlign: "center",
    },
    subtitle: {
        fontSize: "1.3rem",
        fontWeight: "600",
        color: "#4ADE80",
        marginTop: "2rem",
        marginBottom: "0.6rem",
    },
    text: {
        color: "#111827",
        fontSize: "1rem",
        lineHeight: "1.7rem",
        marginBottom: "1rem",
    },
    list: {
        paddingLeft: "1.5rem",
        marginBottom: "1rem",
    },
    listItem: {
        color: "#111827",
        fontSize: "1rem",
        marginBottom: "0.4rem",
    },
};

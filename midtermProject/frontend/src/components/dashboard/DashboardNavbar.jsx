import React from "react";
import { useUser } from "../../hooks/useUser";
import { Link, useLocation } from "react-router-dom";

/**
 * DashboardNavbar
 * ---------------
 * Top navigation bar for all dashboard pages.
 *
 * Features:
 *   • Highlights the active route
 *   • Shows links for all dashboard sections
 *   • Displays user avatar (from useUser)
 *   • Includes notification icon
 *
 * Uses:
 *   - useUser()   → loads logged-in user
 *   - useLocation() → detects current active page
 */

export default function DashboardNavbar() {
    const location = useLocation(); // current route
    const { user } = useUser(); // current logged-in user

    console.log("NAVBAR USER:", user);

    return (
        <nav style={styles.navbar}>
            {/* Left: App Logo */}
            <div style={styles.left}>
                <h2 style={styles.logo}>BudgetMap</h2>
            </div>

            {/* Right side: all links + icons */}
            <div style={styles.right}>
                {/* Regular Nav Links */}
                <Link
                    to="/dashboard"
                    style={{
                        ...styles.navButton,
                        backgroundColor:
                            location.pathname === "/dashboard" ? "#d1fae5" : "#f3f4f6",
                        color:
                            location.pathname === "/dashboard" ? "#047857" : "#374151",
                    }}
                >
                    Dashboard
                </Link>

                <Link
                    to="/dashboard/transactions"
                    style={{
                        ...styles.navButton,
                        backgroundColor:
                            location.pathname === "/dashboard/transactions"
                                ? "#d1fae5"
                                : "#f3f4f6",
                        color:
                            location.pathname === "/dashboard/transactions"
                                ? "#047857"
                                : "#374151",
                    }}
                >
                    Transactions
                </Link>

                <Link
                    to="/dashboard/categories"
                    style={{
                        ...styles.navButton,
                        backgroundColor:
                            location.pathname === "/dashboard/categories"
                                ? "#d1fae5"
                                : "#f3f4f6",
                        color:
                            location.pathname === "/dashboard/categories"
                                ? "#047857"
                                : "#374151",
                    }}
                >
                    Categories
                </Link>

                <Link
                    to="/dashboard/budgets"
                    style={{
                        ...styles.navButton,
                        backgroundColor:
                            location.pathname === "/dashboard/budgets"
                                ? "#d1fae5"
                                : "#f3f4f6",
                        color:
                            location.pathname === "/dashboard/budgets"
                                ? "#047857"
                                : "#374151",
                    }}
                >
                    Budgets
                </Link>

                <Link
                    to="/dashboard/goals"
                    style={{
                        ...styles.navButton,
                        backgroundColor:
                            location.pathname === "/dashboard/goals"
                                ? "#d1fae5"
                                : "#f3f4f6",
                        color:
                            location.pathname === "/dashboard/goals"
                                ? "#047857"
                                : "#374151",
                    }}
                >
                    Goals
                </Link>

                <Link
                    to="/dashboard/reports"
                    style={{
                        ...styles.navButton,
                        backgroundColor:
                            location.pathname === "/dashboard/reports"
                                ? "#d1fae5"
                                : "#f3f4f6",
                        color:
                            location.pathname === "/dashboard/reports"
                                ? "#047857"
                                : "#374151",
                    }}
                >
                    Reports
                </Link>

                {/* ✅ Notification Link (acts like a button) */}
                <Link
                    to="/dashboard/notifications"
                    style={{
                        ...styles.iconLink,
                        backgroundColor:
                            location.pathname === "/dashboard/notifications"
                                ? "#d1fae5"
                                : "#f3f4f6",
                    }}
                    title="Notifications"
                >
                    🔔
                </Link>

                {/* ✅ Avatar Link (goes to settings) */}
                <Link
                    to="/dashboard/settings"
                    title="Go to Settings"
                    style={styles.avatarLink}
                >
                    <img
                        src={user?.avatar_url}
                        alt="User Avatar"
                        style={styles.avatarImage}
                    />
                </Link>
            </div>
        </nav>
    );
}

/* ---------------------------- */
/* Styles */
/* ---------------------------- */
const styles = {
    navbar: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#ffffff",
        padding: "1rem 2.5rem",
        borderBottom: "1px solid #e5e7eb",
        position: "sticky",
        top: 0,
        zIndex: 50,
    },
    left: {
        flex: 1,
    },
    logo: {
        fontSize: "1.25rem",
        fontWeight: "700",
        color: "#111827",
    },
    right: {
        display: "flex",
        alignItems: "center",
        gap: "0.8rem",
        justifyContent: "flex-end",
        flex: 1,
    },
    navButton: {
        textDecoration: "none",
        padding: "0.45rem 0.9rem",
        borderRadius: "6px",
        fontWeight: "500",
        fontSize: "0.9rem",
        transition: "all 0.2s ease",
        border: "1px solid #e5e7eb",
    },
    iconLink: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        width: "42px",
        height: "42px",
        borderRadius: "6px",
        fontSize: "1.2rem",
        border: "1px solid #e5e7eb",
        transition: "all 0.2s ease",
    },
    avatarLink: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        background: "none",
        border: "none",
        borderRadius: "50%",
        cursor: "pointer",
    },
    avatarImage: {
        width: "55px",
        height: "55px",
        borderRadius: "50%",
        border: "3px solid #00E676",
        objectFit: "cover",
    },
};

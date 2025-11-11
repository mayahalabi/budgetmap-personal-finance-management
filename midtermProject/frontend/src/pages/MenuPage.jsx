import React from "react";
import { Link } from "react-router-dom";

export default function MenuBar() {
    return (
        <nav style={styles.navbar}>
            {/* Left side: App Logo / Name */}
            <div style={styles.logoSection}>
                {/* You can use a simple Unicode icon or emoji instead */}
                <span style={styles.icon}>☰</span>
                <span style={styles.logoText}>BudgetMap</span>
            </div>

            {/* Right side: Navigation Links */}
            <div style={styles.navLinks}>
                <Link to="/about" style={styles.textLink}>About Us</Link>

                <Link to="/signup">
                    <button style={styles.signupButton}>Sign Up</button>
                </Link>

                <Link to="/login">
                    <button style={styles.loginButton}>Log In</button>
                </Link>
            </div>
        </nav>
    );
}

const styles = {
    navbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 60px",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 1px 4px rgba(0, 0, 0, 0.05)",
    },

    logoSection: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
    },

    icon: {
        fontSize: "1.3rem",
        color: "#000",
    },

    logoText: {
        fontWeight: "600",
        fontSize: "1.1rem",
        color: "#000",
    },

    navLinks: {
        display: "flex",
        alignItems: "center",
        gap: "15px",
    },

    textLink: {
        color: "#000",
        textDecoration: "none",
        fontWeight: "500",
    },

    signupButton: {
        backgroundColor: "#00E676", // green
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        padding: "8px 18px",
        fontWeight: "600",
        cursor: "pointer",
    },

    loginButton: {
        backgroundColor: "#f3f4f6", // light gray
        color: "#000",
        border: "none",
        borderRadius: "6px",
        padding: "8px 18px",
        fontWeight: "600",
        cursor: "pointer",
    },
};

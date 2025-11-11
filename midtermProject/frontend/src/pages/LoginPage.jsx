import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLogin } from "../hooks/useLogin.js";
import { toast } from "react-toastify";

/**
 * LoginPage
 * ---------
 * This page handles:
 *   • Collecting user input (email + password)
 *   • Submitting login data
 *   • Calling the useLogin hook to authenticate
 *   • Redirecting user on success
 *   • Showing errors and loading states
 */
export default function LoginPage() {

    // Navigation to move user after login
    const navigate = useNavigate();

    // from useLogin → login() sends request to backend
    const { login, loading, error } = useLogin();

    // For showing a green success message
    const [success, setSuccess] = useState(false);

    /**
     * handleLogin
     * -----------
     * Calls the login hook and redirects when successful.
     */
    const handleLogin = async (credentials) => {
        try {
            await login(credentials);        // perform login
            setSuccess(true);                // show UI success
            toast.success("Logged in successfully!");
            navigate("/dashboard");          // redirect
        } catch (err) {
            setSuccess(false);
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.wrapper}>
                <h2 style={styles.title}>
                    Welcome back to{" "} <span style={styles.brand}>BudgetMap</span>
                </h2>

                {/* Login Form */}
                <form
                    onSubmit={(e) => {
                        e.preventDefault(); // prevent page reload

                        // Get input values by name
                        const email = e.target.email.value.trim();
                        const password = e.target.password.value.trim();

                        if (!email || !password) return;

                        // Pass credentials to handleLogin()
                        handleLogin({ email, password });
                    }}
                    style={styles.form}
                >
                    {/* Email Input */}
                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        style={styles.input}
                        disabled={loading}
                    />

                    {/* Password Input */}
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        style={styles.input}
                        disabled={loading}
                    />

                    {/* Forgot password link */}
                    <div style={styles.forgotWrapper}>
                        <a href="/forgot-password" style={styles.forgotLink}>Forgot password?</a>
                    </div>

                    {/* Submit Button */}
                    <button type="submit" disabled={loading} style={styles.loginButton}>
                        {loading ? "Logging in..." : "Log In"}
                    </button>

                    {/* Signup redirect */}
                    <p style={styles.signupText}>
                        Don’t have an account?{" "}
                        <a href="/signup" style={styles.signupLink}>
                            Sign up
                        </a>
                    </p>

                    {/* Error or success messages */}
                    {error && <p style={styles.error}>{error}</p>}
                    {success && <p style={styles.success}>Login successful!</p>}
                </form>
            </div>
        </div>
    );
}

const styles = {
    page: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "calc(100vh - 120px)",
        backgroundColor: "#ffffff",
    },
    wrapper: {
        width: "100%",
        maxWidth: "600px",
        textAlign: "center",
        padding: "2rem",
    },
    title: {
        fontSize: "1.9rem",
        fontWeight: "600",
        color: "#111827",
        marginBottom: "2rem",
        lineHeight: "1.2",
    },
    brand: {
        color: "#00E676",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        backgroundColor: "#f9fafb",
        padding: "2.5rem 3rem",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    },
    input: {
        width: "100%",
        padding: "0.9rem 1.2rem",
        border: "1px solid #e5e7eb",
        borderRadius: "6px",
        fontSize: "1rem",
        outline: "none",
        backgroundColor: "#f3f4f6",
    },
    forgotWrapper: {
        textAlign: "left",
        marginTop: "-0.5rem",
    },
    forgotLink: {
        fontSize: "0.85rem",
        color: "#6b7280",
        textDecoration: "underline",
        cursor: "pointer",
    },
    loginButton: {
        marginTop: "0.5rem",
        backgroundColor: "#00E676",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        padding: "0.9rem",
        fontSize: "1rem",
        fontWeight: "600",
        cursor: "pointer",
        transition: "background-color 0.3s ease",
    },
    signupText: {
        marginTop: "1rem",
        fontSize: "0.9rem",
        color: "#6b7280",
    },
    signupLink: {
        color: "#00E676",
        fontWeight: "500",
        textDecoration: "underline",
    },
    error: {
        color: "#dc2626",
        fontSize: "0.9rem",
        marginTop: "0.5rem",
    },
    success: {
        color: "#16a34a",
        fontSize: "0.9rem",
        marginTop: "0.5rem",
    },
};

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSignUp } from "../hooks/useSignUp.js";
import { toast } from "react-toastify";

/**
 * SignUpPage
 * ----------
 * This page handles the full signup workflow:
 *   • Collects user input (name, email, password)
 *   • Allows choosing an avatar
 *   • Calls useSignUp() to create account in backend
 *   • Shows errors or success messages
 *   • Redirects user to /login after success
 */
export default function SignUpPage() {

  // Hook that sends signup request to backend
  const { signup, loading, error } = useSignUp();

  // Navigation to move user after signup
  const navigate = useNavigate();

  // For showing a green success message
  const [success, setSuccess] = useState(false);

  // List of avatar choices
  const AVATARS = [
    "/avatars/avatar1.png",
    "/avatars/avatar2.png",
  ];

  // Currently selected avatar (default = first one)
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]); // default avatar

  /**
   * handleSignup
   * ------------
   * Sends signup data + avatar to backend.
   */
  const handleSignup = async (credentials) => {
    try {

      // Send request with avatar included
      await signup({ ...credentials, avatar_url: selectedAvatar });

      setSuccess(true);
      toast.success("Account created!");

      // Redirect to login page
      navigate("/login");

    } catch {
      setSuccess(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>
        <h2 style={styles.title}>
          Create your <span style={styles.brand}>BudgetMap</span> account
        </h2>

        {/* Signup form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();

            // Gather input values manually
            const first_name = e.target.first_name.value.trim();
            const last_name = e.target.last_name.value.trim();
            const email = e.target.email.value.trim();
            const password = e.target.password.value.trim();

            // Basic validation
            if (!first_name || !last_name || !email || !password) return;

            // Call signup handler
            handleSignup({ first_name, last_name, email, password });
          }}
          style={styles.form}
        >

          {/* Inputs */}
          <input name="first_name" placeholder="First Name" style={styles.input} disabled={loading} />
          <input name="last_name" placeholder="Last Name" style={styles.input} disabled={loading} />
          <input name="email" type="email" placeholder="Email" style={styles.input} disabled={loading} />
          <input name="password" type="password" placeholder="Password" style={styles.input} disabled={loading} />

          {/* Avatar Section */}
          <p style={{ fontWeight: "500", marginTop: "1rem" }}>Choose your avatar:</p>

          <div style={styles.avatarGrid}>
            {AVATARS.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setSelectedAvatar(src)}
                style={{
                  ...styles.avatarButton,
                  border:
                    selectedAvatar === src ? "3px solid #00E676" : "1px solid #ccc",
                }}
              >
                <img src={src} alt="avatar" style={styles.avatarImage} />
              </button>
            ))}
          </div>

          {/* Submit button */}
          <button type="submit" disabled={loading} style={styles.signupButton}>
            {loading ? "Creating account..." : "Sign Up"}
          </button>

          {/* Error + Success */}
          {error && <p style={styles.error}>{error}</p>}
          {success && <p style={styles.success}>Account created successfully!</p>}

          {/* Login redirect */}
          <p style={styles.loginText}>
            Already have an account? <a href="/login" style={styles.loginLink}>Log in</a>
          </p>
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
  avatarGrid: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    marginTop: "0.5rem",
  },
  avatarButton: {
    backgroundColor: "white",
    borderRadius: "50%",
    padding: "4px",
    cursor: "pointer",
  },
  avatarImage: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
  },
  signupButton: {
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
  error: { color: "#dc2626", fontSize: "0.9rem", marginTop: "0.5rem" },
  success: { color: "#16a34a", fontSize: "0.9rem", marginTop: "0.5rem" },
  loginText: { marginTop: "1rem", fontSize: "0.9rem", color: "#6b7280" },
  loginLink: { color: "#00E676", fontWeight: "500", textDecoration: "underline" },
};

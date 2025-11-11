import React from "react";
import { useSettings } from "../hooks/useSettings.js";
import SettingsForm from "../components/SettingsForm.jsx";
import { useLogout } from "../hooks/useLogout.js";

export default function SettingsPage() {
    const { user, updateUser, updatePassword, loading } = useSettings();
    const { logout } = useLogout();

    return (
        <div style={styles.page}>
            <div style={styles.wrapper}>
                <h2 style={styles.title}>Settings</h2>

                {loading && !user ? (
                    <p style={styles.loading}>Loading...</p>
                ) : (
                    <>
                        <SettingsForm
                            user={user}
                            onSaveProfile={updateUser}
                            onSavePassword={updatePassword}
                            loading={loading}
                        />

                        {/* LOGOUT BUTTON GOES HERE */}
                        <button
                            onClick={logout}
                            style={styles.logoutButton}
                        >
                            Logout
                        </button>
                    </>
                )}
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
    wrapper: {
        width: "100%",
        maxWidth: "650px",
    },
    title: {
        fontSize: "2rem",
        fontWeight: "600",
        marginBottom: "2rem",
        color: "#046033",
        textAlign: "center",
    },
    loading: {
        textAlign: "center",
        color: "#6b7280",
    },

    logoutButton: {
        marginTop: "2rem",
        width: "100%",
        padding: "1rem",
        backgroundColor: "#EF4444",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        fontSize: "1.1rem",
        fontWeight: "600",
        cursor: "pointer",
    },
};

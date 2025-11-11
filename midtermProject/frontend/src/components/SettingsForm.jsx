import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";

/**
 * SettingsForm
 * ------------
 * Handles:
 *   • Updating profile info (first name, last name, email)
 *   • Changing password (current, new, confirm)
 *
 * Backend communication is done through:
 *   • onSaveProfile(data)
 *   • onSavePassword({ oldPassword, newPassword })
 */

export default function SettingsForm({
    user,
    onSaveProfile,
    onSavePassword,
    loading
}) {

    // Profile input state
    const [profileData, setProfileData] = useState({
        first_name: "",
        last_name: "",
        email: ""
    });

    // Password input state
    const [passwordData, setPasswordData] = useState({
        current_password: "",
        new_password: "",
        confirm_password: ""
    });

    // Fill profile inputs when `user` loads
    useEffect(() => {
        if (user) {
            setProfileData({
                first_name: user.first_name || "",
                last_name: user.last_name || "",
                email: user.email || ""
            });
        }
    }, [user]);

    // Handle profile form typing
    const handleProfileChange = (e) => {
        const { name, value } = e.target;
        setProfileData(prev => ({ ...prev, [name]: value }));
    };

    // Handle password form typing
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordData(prev => ({ ...prev, [name]: value }));
    };

    // Submit profile edit
    const submitProfile = (e) => {
        e.preventDefault();
        onSaveProfile(profileData);
    };

    // Submit password update
    const submitPassword = async (e) => {
        e.preventDefault();

        // Basic validation
        if (passwordData.new_password !== passwordData.confirm_password) {
            toast.error("Passwords do not match");
            return;
        }

        if (passwordData.new_password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        try {

            // Save via hook
            await onSavePassword({
                oldPassword: passwordData.current_password,
                newPassword: passwordData.new_password
            });

            // Reset form
            setPasswordData({
                current_password: "",
                new_password: "",
                confirm_password: ""
            });

        } catch {
            // Errors handled in hook
        }
    };

    return (
        <div>

            {/* PROFILE SECTION */}
            <h3 style={styles.sectionTitle}>Profile Information</h3>
            <form onSubmit={submitProfile} style={styles.section}>

                {/* FIRST NAME FIELD */}
                <label style={styles.label}>First Name</label>
                <input
                    name="first_name"
                    value={profileData.first_name}
                    onChange={handleProfileChange}
                    style={styles.input}
                />

                {/* LAST NAME FIELD */}
                <label style={styles.label}>Last Name</label>
                <input
                    name="last_name"
                    value={profileData.last_name}
                    onChange={handleProfileChange}
                    style={styles.input}
                />

                {/* EMAIL FIELD */}
                <label style={styles.label}>Email</label>
                <input
                    name="email"
                    value={profileData.email}
                    onChange={handleProfileChange}
                    style={styles.input}
                />

                <button style={styles.saveButton} disabled={loading}>
                    {loading ? "Saving..." : "Save Profile"}
                </button>
            </form>

            {/* PASSWORD SECTION */}
            <h3 style={styles.sectionTitle}>Change Password</h3>
            <form onSubmit={submitPassword} style={styles.section}>

                {/* OLD PASSWORD FIELD */}
                <label style={styles.label}>Current Password</label>
                <input
                    type="password"
                    name="current_password"
                    value={passwordData.current_password}
                    onChange={handlePasswordChange}
                    style={styles.input}
                />

                {/* NEW PASSWORD FIELD */}
                <label style={styles.label}>New Password</label>
                <input
                    type="password"
                    name="new_password"
                    value={passwordData.new_password}
                    onChange={handlePasswordChange}
                    style={styles.input}
                />

                {/* CONFIRM PASSWORD FIELD */}
                <label style={styles.label}>Confirm Password</label>
                <input
                    type="password"
                    name="confirm_password"
                    value={passwordData.confirm_password}
                    onChange={handlePasswordChange}
                    style={styles.input}
                />

                <button style={styles.saveButton} disabled={loading}>
                    {loading ? "Updating..." : "Update Password"}
                </button>
            </form>
        </div>
    );
}

// Styles
const styles = {
    sectionTitle: {
        fontSize: "1.5rem",
        fontWeight: "600",
        marginTop: "2rem",
        marginBottom: "0.8rem",
        color: "#046033",
    },
    section: {
        background: "#f9fafb",
        padding: "1.5rem",
        borderRadius: "10px",
        marginBottom: "2rem",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
    },
    label: {
        display: "block",
        marginTop: "1rem",
        marginBottom: "0.3rem",
        fontWeight: "500",
        fontSize: "0.9rem",
    },
    input: {
        width: "100%",
        padding: "0.8rem",
        borderRadius: "6px",
        border: "1px solid #d1d5db",
        background: "#ffffff",
    },
    saveButton: {
        width: "100%",
        marginTop: "1.5rem",
        padding: "0.9rem",
        background: "#00E676",
        color: "#fff",
        borderRadius: "6px",
        border: "none",
        fontSize: "1rem",
        fontWeight: "600",
        cursor: "pointer",
    },
};

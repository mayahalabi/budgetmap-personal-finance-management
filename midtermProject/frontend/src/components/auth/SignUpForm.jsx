import React, { useState, useEffect } from "react";

/**
 * SignUpForm Component
 * --------------------
 * A reusable form used for:
 *    Creating a new user (sign up)
 *    Editing an existing user (admin mode)
 *
 * Props:
 *   • onSave(form, userId?)  → submit handler
 *   • editUser               → existing user data (optional)
 *   • onCancel               → cancel editing (only shown in edit mode)
 *   • loading                → disable inputs while request is processing
 */
export function SignUpForm({ onSave, editUser, onCancel, loading = false }) {

    // Form data
    const [form, setForm] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        avatar_url: "",
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    /**
     * useEffect
     * ---------
     * If editUser is passed, fill the form with user data.
     * Otherwise reset to empty fields.
     */
    useEffect(() => {
        if (editUser) setForm(editUser);
        else
            setForm({ first_name: "", last_name: "", email: "", password: "", avatar_url: "" });
        setSuccess(false);
    }, [editUser]);

    /**
     * handleChange
     * ------------
     * Updates form values when user types.
     * Clears error for the current field if it was present.
     */
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Update just the changed field
        setForm((prev) => ({ ...prev, [name]: value }));

        // Clear error on that specific field
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    /**
     * validateForm
     * ------------
     * Checks that all required fields are filled correctly.
     * Adds errors to state if validation fails.
     */
    const validateForm = () => {
        const newErrors = {};

        if (!form.first_name.trim()) newErrors.first_name = "First Name is required";
        if (!form.last_name.trim()) newErrors.last_name = "Last name is required";
        if (!form.email.trim()) newErrors.email = "Email is required";
        if (!form.password.trim()) newErrors.password = "Password is required";
        if (!form.avatar_url) newErrors.avatar_url = "Pick! Avatar is required";

        setErrors(newErrors);

        // If no errors, the form is valid
        return Object.keys(newErrors).length === 0;
    };

    /**
     * handleSubmit
     * ------------
     * Prevents page refresh, validates form,
     * then calls onSave() passed from the parent.
     */
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        // Pass form data and user_id (only if editing)
        onSave(form, editUser?.user_id);
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
            <h2>Sign Up</h2>
            <p>Create your account and get started</p>

            {/* FIRST NAME */}
            <div>
                <input
                    name="first_name"
                    placeholder="First Name"
                    value={form.first_name}
                    onChange={handleChange}
                    disabled={loading}
                />
                {errors.first_name && <span style={{ color: "red" }}>{errors.first_name}</span>}
            </div>

            {/* LAST NAME */}
            <div>
                <input
                    name="last_name"
                    placeholder="Last Name"
                    value={form.last_name}
                    onChange={handleChange}
                    disabled={loading}
                />
                {errors.last_name && <span style={{ color: "red" }}>{errors.last_name}</span>}
            </div>

            {/* EMAIL */}
            <div>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    disabled={loading}
                />
                {errors.email && (<span style={{ color: "red" }}>{errors.email}</span>)}
            </div>

            {/* PASSWORD */}
            <div>
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                />
                {errors.password_hash && (
                    <span style={{ color: "red" }}>{errors.password_hash}</span>
                )}
            </div>

            {/* AVATAR SELECTOR */}
            <div>
                <p>Choose an avatar:</p>
                <div style={{ display: "flex", gap: "1rem" }}>
                    {["/avatars/avatar1.png", "/avatars/avatar2.png", "/avatars/avatar3.png"].map(
                        (src) => (
                            <img
                                key={src}
                                src={src}
                                alt="avatar"
                                width="70"
                                height="70"
                                onClick={() => setForm((prev) => ({ ...prev, avatar_url: src }))}
                                style={{
                                    borderRadius: "50%",
                                    cursor: "pointer",
                                    border:
                                        form.avatar_url === src
                                            ? "3px solid #00E676"
                                            : "1px solid #ccc",
                                }}
                            />
                        )
                    )}
                </div>
                {errors.avatar_url && (
                    <span style={{ color: "red" }}>{errors.avatar_url}</span>
                )}
            </div>

            {/* SUCCESS MESSAGE */}
            {success && (<p style={{ color: "green" }}>Registration successful!</p>
            )}

            {/* SUBMIT BUTTON */}
            <button type="submit" disabled={loading}>
                {loading
                    ? "Creating account..."
                    : editUser
                        ? "Update User"
                        : "Sign Up"}
            </button>

            {/* CANCEL BUTTON IN EDIT MODE */}
            {editUser && (
                <button type="button" onClick={onCancel} disabled={loading}>
                    Cancel
                </button>
            )}

            {/* LOGIN LINK */}
            <div>
                <p>
                    Already have an account? <a href="/login">Login</a>
                </p>
            </div>
        </form>
    );
}

export default SignUpForm;
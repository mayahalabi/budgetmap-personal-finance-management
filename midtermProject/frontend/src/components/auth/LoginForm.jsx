import React, { useState, useEffect } from 'react';

/**
 * LoginForm Component
 * -------------------
 * Handles:
 *  • collecting email & password
 *  • showing input errors
 *  • sending form data to parent via onLogin()
 *
 * Props:
 *  - onLogin: function provided by parent to trigger login logic
 *  - loading: disables inputs while API request is in progress
 */
export default function LoginForm({ onLogin, loading = false }) {

    // Form values: { email, password }
    const [loginForm, setLoginForm] = useState({ email: '', password: '' });

    // Form errors: { email: "error message", password: "error message" }
    const [errors, setErrors] = useState({});

    // Run once on first render → reset form & errors
    useEffect(() => {
        setLoginForm({ email: '', password: '' });
        setErrors({});
    }, []);

    /**
     * handleChange()
     * --------------
     * Updates the specific field (email or password)
     * e.target.name = field name
     * e.target.value = field value
     */
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Update only the changed field
        setLoginForm(prev => ({ ...prev, [name]: value }));

        // Clear error for that field (if any)
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    /**
     * validateForm()
     * --------------
     * Checks if email & password are not empty.
     * Returns true if valid; false otherwise.
     */
    const validateForm = () => {
        const newErrors = {};

        if (!loginForm.email.trim()) newErrors.email = 'Email is required';
        if (!loginForm.password.trim()) newErrors.password = 'Password is required';

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    /**
     * handleSubmit()
     * --------------
     * Prevents page refresh.
     * Validates form.
     * Sends form data to parent via onLogin().
     */
    const handleSubmit = (e) => {
        e.preventDefault();          // Stop page refresh
        if (!validateForm()) return; // Block submit if errors exist
        onLogin(loginForm);          // Pass { email, password } to parent
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>

            {/* EMAIL INPUT */}
            <input
                name="email"
                type="email"
                placeholder="Email"
                value={loginForm.email}
                onChange={handleChange}
                disabled={loading}
            />
            {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}

            {/* PASSWORD INPUT */}
            <input
                name="password"
                type="password"
                placeholder="Password"
                value={loginForm.password}
                onChange={handleChange}
                disabled={loading}
            />
            {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}

            {/* SUBMIT BUTTON */}
            <button type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
            </button>

        </form>
    )
}


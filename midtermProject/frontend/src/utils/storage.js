class Storage {
    /** Save logged-in user */
    static setUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    }

    /** Get current user */
    static getUser() {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) return null;
        return JSON.parse(storedUser);
    }

    /** Clear user (on logout) */
    static clearUser() {
        localStorage.removeItem('user');
    }
}

export default Storage;

/**
 * User Entity
 * -----------
 * Represents an application user and their profile data.
 */
export class User {

    /**
     * Create a User entity.
     * @param {Object} param0 - User fields
     */
    constructor({ user_id, first_name, last_name, email,
        password, avatar_url, created_at, updated_at }) {
        this.user_id = user_id; // unique ID
        this.first_name = first_name; // user first name
        this.last_name = last_name; // user last name
        this.email = email; // email address
        this.password = password; // hashed password
        this.avatar_url = avatar_url; // profile image
        this.created_at = created_at; // created timestamp
        this.updated_at = updated_at; // updated timestamp
    }

}

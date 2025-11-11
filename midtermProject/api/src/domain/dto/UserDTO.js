/**
 * UserDTO
 * -------
 * Standardized structure for transferring user data.
 *
 * Purpose:
 *   • Ensures consistent user shape across DB, services, and API
 *   • Only exposes needed fields (safe for responses)
 *   • Makes user object predictable for the frontend
 */
export default class UserDTO {

    /**
     * Create a new DTO instance.
     * @param {Object} param0 - User fields
     */
    constructor({ user_id, first_name, last_name, email,
        password, avatar_url, created_at, updated_at }) {
        this.user_id = user_id;
        this.first_name = first_name;
        this.last_name = last_name;
        this.email = email;
        this.password = password;
        this.avatar_url = avatar_url;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }

    /**
     * Convert a raw DB record into a DTO.
     * @param {Object} entity - Raw user entity
     * @returns {UserDTO}
     */
    static fromEntity(entity) {
        return new UserDTO({
            user_id: entity.user_id,
            first_name: entity.first_name,
            last_name: entity.last_name,
            email: entity.email,
            password: entity.password,
            avatar_url: entity.avatar_url,
            created_at: entity.created_at,
            updated_at: entity.updated_at
        });
    }

}

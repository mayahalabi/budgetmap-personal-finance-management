import UserDTO from '../domain/dto/UserDTO.js';

/**
 * Handles user-related business logic between controllers and the repository.
 * Retrieves data, applies logic, and returns UserDTO results.
 */
export class UserService {
    /**
     * Initializes the UserService with a UserRepository instance.
     *
     * @param {Object} userRepository - An instance of the UserRepository used for database operations.
     */
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Retrieves all users from the database.
     *
     * @returns {Promise<UserDTO[]>} A list of UserDTO instances representing all users.
     */
    async listUsers() {
        return (await this.userRepository.findAll()).map(UserDTO.fromEntity);
    }

    /**
     * Retrieves a single user by their ID.
     *
     * @param {number|string} id - The unique identifier of the user.
     * @returns {Promise<UserDTO|null>} The UserDTO if found, or null if the user does not exist.
     */
    async getUser(id) {
        const user = await this.userRepository.findById(id);
        return user;
    }

    /**
     * Creates a new user record.
     *
     * @param {Object} data - The user properties.
     * @returns {Promise<UserDTO>} The newly created UserDTO instance.
     */
    async createUser(data) {
        return UserDTO.fromEntity(await this.userRepository.create(data))
    }

    /**
     * Updates an existing user record.
     *
     * @param {number|string} id - The user ID.
     * @param {Object} data - The updated user data.
     * @returns {Promise<UserDTO|null>} The updated UserDTO instance or null if the user was not found.
     */
    async updateUser(id, data) {
        const user = await this.userRepository.update(id, data);
        return user ? UserDTO.fromEntity(user) : null;
    }

    /**
     * Deletes a user by ID.
     *
     * @param {number|string} id - The ID of the user to delete.
     * @returns {Promise<boolean>} True if the user was deleted, false otherwise.
     */
    async deleteUser(id) {
        return await this.userRepository.deleteUser(id);
    }
    
}

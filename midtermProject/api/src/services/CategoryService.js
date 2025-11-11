import CategoryDTO from '../domain/dto/CategoryDTO.js';

/**
 * Handles all category-related business logic.
 *
 * Connects controllers to the repository, applies user-specific filters,
 * and converts raw entities into CategoryDTOs.
 */
export class CategoryService {

    /**
     * Injects the CategoryRepository.
     *
     * @param {Object} categoryRepository - Data access layer for categories.
     */
    constructor(categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    /**
     * Retrieves all categories from the database.
     *
     * @returns {Promise<CategoryDTO[]>} A list of CategoryDTO instances representing all categories.
     */
    async listCategories() {
        return (await this.categoryRepository.findAll()).map(CategoryDTO.fromEntity);
    }

    /**
     * Returns all categories that belong to a specific user.
     */
    async listCategoriesByUser(userId) {
        const categories = await this.categoryRepository.findAllByUserId(userId);
        return categories.map(CategoryDTO.fromEntity);
    }

    /**
     * Retrieves a single category by their ID.
     *
     * @param {number|string} id - The unique identifier of the category.
     * @returns {Promise<CategoryDTO|null>} The CategoryDTO if found, or null if the category does not exist.
     */
    async getCategory(id) {
        const category = await this.categoryRepository.findById(id);
        return category;
    }

    /**
     * Creates a new category record.
     *
     * @param {Object} data - The category properties.
     * @returns {Promise<CategoryDTO>} The newly created CategoryDTO instance.
     */
    async createCategory(data) {
        return CategoryDTO.fromEntity(await this.categoryRepository.create(data))
    }

    /**
     * Updates an existing category record.
     *
     * @param {number|string} id - The category ID.
     * @param {Object} data - The updated category data.
     * @returns {Promise<CategoryDTO|null>} The updated CategoryDTO instance or null if the category was not found.
     */
    async updateCategory(id, data) {
        const category = await this.categoryRepository.update(id, data);
        return category ? CategoryDTO.fromEntity(category) : null;
    }

    /**
     * Deletes a category by ID.
     *
     * @param {number|string} id - The ID of the category to delete.
     * @returns {Promise<boolean>} True if the category was deleted, false otherwise.
     */
    async deleteCategory(id, userId) {
        return await this.categoryRepository.delete(id, userId);
    }

    /**
     * Searches categories by name for a specific user.
     */
    async searchCategories(query, userId) {
        return this.categoryRepository.search(query, userId);
    }

}

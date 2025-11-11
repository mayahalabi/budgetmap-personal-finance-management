/**
 * CategoryDTO
 * -----------
 * Standardizes category records before sending them to services or API responses.
 *
 * Purpose:
 *   • Clean structure for category data
 *   • Keeps API output consistent
 *   • Converts raw DB entities into safe objects
 */
export default class CategoryDTO {

    /**
     * Create a new DTO instance.
     * @param {Object} param0 - Category fields
     */
    constructor({ category_id, name, created_at, updated_at, user_id }) {
        this.category_id = category_id;
        this.name = name;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.user_id = user_id;
    }

    /**
     * Convert a raw database category record into a CategoryDTO.
     * @param {Object} entity - Raw DB category
     * @returns {CategoryDTO}
     */
    static fromEntity(entity) {
        return new CategoryDTO(entity);
    }

}

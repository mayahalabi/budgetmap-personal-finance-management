/**
 * Category Entity
 * ---------------
 * Represents a user-defined category (e.g., Groceries, Salary).
 * Stores the basic structure saved in the system.
 */
export class Category {

    /**
     * Create a Category entity.
     * @param {Object} param0 - Category fields
     */
    constructor({ category_id, name, created_at, updated_at, user_id }) {
        this.category_id = category_id; // unique ID
        this.name = name; // category name
        this.created_at = created_at; // timestamp
        this.updated_at = updated_at; // last update timestamp
        this.user_id = user_id; // owner
    }

}
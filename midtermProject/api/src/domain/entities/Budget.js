/**
 * Budget Entity
 * -------------
 * Represents a monthly spending limit for a specific category.
 * Defines the structure stored in the system.
 */
export class Budget {
    
    /**
     * Create a Budget entity.
     * @param {Object} param0 - Budget fields
     */
    constructor({ budget_id, limit_amount, category_id, month,
        created_at, updated_at, user_id }) {
        this.budget_id = budget_id; // unique ID
        this.limit_amount = limit_amount; // spending limit
        this.category_id = category_id; // linked category
        this.month = month; // "YYYY-MM-01"
        this.created_at = created_at; // timestamp
        this.updated_at = updated_at; // last update timestamp
        this.user_id = user_id; // owner
    }
    
}
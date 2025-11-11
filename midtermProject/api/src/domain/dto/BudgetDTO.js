/**
 * BudgetDTO
 * ---------
 * Data Transfer Object for budget records.
 *
 * Purpose:
 *   • Standardizes budget data coming from the database
 *   • Ensures safe, clean values are returned in API responses
 *   • Used by services and controllers for consistent formatting
 */
export default class BudgetDTO {

    /**
     * Create a new DTO instance.
     * @param {Object} param0 - Budget fields
     */
    constructor({ budget_id, limit_amount, monthDate,
        created_at, updated_at, user_id, spent, remaining, progress, category }) {
        this.budget_id = budget_id;
        this.limit_amount = limit_amount;
        this.monthDate = monthDate;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.user_id = user_id;
        this.spent = spent;
        this.remaining = remaining;
        this.progress = progress;
        this.category = category;
    }

    /**
     * Convert a database entity into a BudgetDTO.
     * @param {Object} entity - Raw DB budget record
     * @returns {BudgetDTO}
     */
    static fromEntity(entity) {
        return new BudgetDTO(entity);
    }

}

/**
 * TransactionDTO
 * ---------------
 * Provides a clean, consistent structure for transaction data.
 *
 * Purpose:
 *   • Standardizes transaction objects across DB, services, and API
 *   • Ensures only relevant fields are exposed
 *   • Makes frontend rendering predictable (amount, type, category, etc.)
 */
export default class TransactionDTO {

    /**
     * Create a new DTO instance.
     * @param {Object} param0 - Transaction fields
     */
    constructor({ transaction_id, amount, type, description, category_name,
        user_id, category_id, created_at, updated_at }) {
        this.transaction_id = transaction_id;
        this.amount = amount;
        this.type = type;
        this.description = description;
        this.category_name = category_name;
        this.user_id = user_id;
        this.category_id = category_id;
        this.created_at = created_at;
        this.updated_at = updated_at;
    }

    /**
     * Convert a raw DB record into a DTO.
     * @param {Object} entity - Raw transaction entity
     * @returns {TransactionDTO}
     */
    static fromEntity(entity) {
        return new TransactionDTO(entity);
    }

}

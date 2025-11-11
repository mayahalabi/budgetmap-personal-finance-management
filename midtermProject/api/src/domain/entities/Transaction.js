
/**
 * Transaction Entity
 * ------------------
 * Represents a financial transaction (income or expense)
 * created by a user.
 */
export class Transaction {

    /**
     * Create a Transaction entity.
     * @param {Object} param0 - Transaction fields
     */
    constructor({ transaction_id, amount, type, description, category_name,
        user_id, category_id, created_at, updated_at }) {
        this.transaction_id = transaction_id; // unique ID
        this.amount = amount; // money amount
        this.type = type; // "income" | "expense"
        this.description = description; // optional note
        this.category_name = category_name; // category name (JOIN result)
        this.user_id = user_id; // owner
        this.category_id = category_id; // related category
        this.created_at = created_at; // created timestamp
        this.updated_at = updated_at; // updated timestamp
    }

}
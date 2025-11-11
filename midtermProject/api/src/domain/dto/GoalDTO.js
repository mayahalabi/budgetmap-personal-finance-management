/**
 * GoalDTO
 * -------
 * Provides a clean, consistent structure for goal records.
 *
 * Purpose:
 *   • Standardizes goal data across DB, services, and responses
 *   • Ensures predictable formatting for financial goals
 *   • Makes API output safe and easy to consume
 */
export default class GoalDTO {

    /**
     * Create a new DTO instance.
     * @param {Object} param0 - Goal fields
     */
    constructor({ goal_id, title, target_amount, current_amount,
        target_date, created_at, updated_at, user_id }) {
        this.goal_id = goal_id;
        this.title = title;
        this.target_amount = target_amount;
        this.current_amount = current_amount;
        this.target_date = target_date;
        this.created_at = created_at;
        this.updated_at = updated_at;
        this.user_id = user_id;
    }

    /**
     * Convert a raw database goal into a GoalDTO.
     * @param {Object} entity - Raw DB goal
     * @returns {GoalDTO}
     */
    static fromEntity(entity) {
        return new GoalDTO(entity);
    }

}

/**
 * Goal Entity
 * -----------
 * Represents a savings or financial objective set by the user.
 * Stores title, target amount, progress, and target date.
 */
export class Goal {
    
    /**
     * Create a Goal entity.
     * @param {Object} param0 - Goal fields
     */
    constructor({ goal_id, title, target_amount, current_amount,
        target_date, created_at, updated_at, user_id }) {
        this.goal_id = goal_id; // unique ID
        this.title = title; // goal name
        this.target_amount = target_amount; // target amount to reach
        this.current_amount = current_amount; // saved so far
        this.target_date = target_date; // deadline
        this.created_at = created_at; // created timestamp
        this.updated_at = updated_at;// last updated timestamp
        this.user_id = user_id; // owner
    }

}
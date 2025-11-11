import BudgetDTO from '../domain/dto/BudgetDTO.js';

/**
 * Handles all budget-related business logic.
 *
 * Converts raw repository results into DTOs,
 * performs user-based queries, and forwards CRUD operations.
 */
export class BudgetService {

    /**
     * Injects the BudgetRepository.
     *
     * @param {Object} budgetRepository - Data access layer for budgets.
     */
    constructor(budgetRepository) {
        this.budgetRepository = budgetRepository;
    }

    /**
     * Returns all budgets.
     */
    async listBudgets() {
        return (await this.budgetRepository.findAll()).map(BudgetDTO.fromEntity);
    }

    /**
     * Returns a single budget by ID.
     */
    async getBudget(id) {
        const budget = await this.budgetRepository.findById(id);
        return budget;
    }

    /**
     * Creates a new budget.
     */
    async createBudget(data) {
        return BudgetDTO.fromEntity(await this.budgetRepository.create(data))
    }

    /**
     * Updates an existing budget.
     * Returns null if not found.
     */
    async updateBudget(id, data) {
        const budget = await this.budgetRepository.update(id, data);
        return budget ? BudgetDTO.fromEntity(budget) : null;
    }

    /**
     * Deletes a budget by ID.
     */
    async deleteBudget(id) {
        return await this.budgetRepository.delete(id);
    }

    /**
     * Returns all budgets for a user,
     * optionally filtered by month.
     */
    async listBudgetsByUser(userId, monthDate) {
        const budgets = await this.budgetRepository.findAllByUserId(userId, monthDate);
        return budgets.map(BudgetDTO.fromEntity);
    }

    /**
     * Searches budgets by keyword for a specific user and month.
     */
    async searchBudgets(query, userId, monthDate) {
        return this.budgetRepository.search(query, userId, monthDate);
    }

    /**
     * Finds a budget by user and category.
     */
    async findByCategory(user_id, category_id) {
        return this.budgetRepository.findByCategory(user_id, category_id);
    }
    
}

import { validationResult } from 'express-validator'

/**
 * Handles incoming HTTP requests for budget operations.
 *
 * Validates input, delegates logic to the BudgetService,
 * and sends appropriate JSON responses.
 */
export class BudgetController {

    /**
     * Initializes the controller with a BudgetService instance.
     *
     * @param {Object} budgetService - Service handling budget business logic.
     */
    constructor(budgetService) {
        this.budgetService = budgetService;
    }

    /**
     * Validates incoming request data using express-validator.
     *
     * @private
     */
    _validate(req, res) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        return null;
    }

    /**
     * Retrieves all budgets.
     *
     * @route GET /budgets
     */
    list = async (req, res, next) => {
        try {
            res.json(await this.budgetService.listBudgets());
        } catch (e) {
            next(e);
        }
    }

    /**
     * Retrieves all budgets for the logged-in user.
     * Accepts optional ?month=YYYY-MM to filter by month.
     *  
     * @route GET /budgets/user
     */
    listByUser = async (req, res, next) => {
        try {
            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            const monthDate = req.query.month || new Date();
            // If frontend sends month use it, otherwise use current date

            const budgets = await this.budgetService.listBudgetsByUser(userId, monthDate);
            res.status(200).json(budgets);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Retrieves a specific budget by ID.
     *
     * @route GET /budgets/:id
     */
    get = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }
            const budget = await this.budgetService.getBudget(req.params.id);
            if (!budget) {
                return res.status(404).json({ message: 'Budget not found' })
            }
            res.status(200).json(budget)
        } catch (e) {
            next(e);
        }
    }

    /**
     * Creates a new budget.
     *
     * @route POST /budgets
     */
    create = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: 'Unauthorized' });
            }

            const { category_id, limit_amount, month } = req.body;

            const budgetData = {
                user_id: userId,
                category_id,
                limit_amount,
                month
            };

            const newBudget = await this.budgetService.createBudget(budgetData);

            res.status(201).json(newBudget);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Updates an existing budget.
     *
     * @route PUT /budgets/:id
     */
    update = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }

            const updatedBudget = await this.budgetService.updateBudget(req.params.id, req.body);
            if (!updatedBudget) {
                return res.status(404).json({ message: 'Budget not found' });
            }
            res.status(201).json(updatedBudget)
        } catch (e) {
            next(e);
        }
    }

    /**
     * Deletes a budget by ID.
     *
     * @route DELETE /budgets/:id
     */
    delete = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }

            const deleted = await this.budgetService.deleteBudget(req.params.id);
            if (!deleted) {
                return res.status(404).json('Budget not found');
            }

            res.status(200).json({ message: "Deleted successfully" });

        } catch (e) {
            next(e);
        }
    }

    /**
     * Searches for budgets by period.
     *
     * @route GET /categories/search?q=keyword
     */
    search = async (req, res, next) => {
        try {
            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: 'Unauthorized' });
            }

            const query = req.query.q;
            if (!query || !query.trim()) {
                return res.status(400).json({ message: 'Search query is required' });
            }

            const monthDate = req.query.month || new Date().toISOString().slice(0, 10);

            const budgets = await this.budgetService.searchBudgets(query, userId, monthDate);
            res.status(200).json(budgets);
        } catch (e) {
            next(e);
        }
    };

}

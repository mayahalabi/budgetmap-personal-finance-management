import { validationResult } from 'express-validator'

export class GoalController {

    constructor(goalService) {
        this.goalService = goalService;
    }

    /**
     * Validates request body using express-validator.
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
     * Get all goals (admin-level).
     * @route GET /goals
     */
    list = async (req, res, next) => {
        try {
            res.json(await this.goalService.listGoals());
        } catch (e) {
            next(e);
        }
    }

    /**
     * Get goals for the logged-in user.
     * @route GET /goals/user
     */
    listByUser = async (req, res, next) => {
        try {
            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            const goals = await this.goalService.listGoalsByUser(userId);
            res.status(200).json(goals);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Get a single goal by ID.
     * @route GET /goals/:id
     */
    get = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }
            const goal = await this.goalService.getGoal(req.params.id);
            if (!goal) {
                return res.status(404).json({ message: 'Goal not found' })
            }
            res.status(200).json(goal)
        } catch (e) {
            next(e);
        }
    }

    /**
     * Create a new goal for the logged-in user.
     * @route POST /goals
     */
    create = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            // Merge request body + token user_id
            const goalData = {
                ...req.body,
                user_id: userId,
                current_amount: Number(req.body.current_amount) || 0,
                target_amount: Number(req.body.target_amount),
            };

            // Basic validation
            if (!goalData.title || !goalData.target_amount || !goalData.target_date) {
                return res.status(400).json({ message: "Missing required fields" });
            }

            const goal = await this.goalService.createGoal(goalData);
            res.status(201).json(goal);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Update an existing goal.
     * @route PUT /goals/:id
     */
    update = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            const { id } = req.params;
            const { title, target_amount, current_amount, target_date } = req.body;

            // Basic validation (to avoid null/undefined DB errors)
            if (!title || !target_amount || !target_date) {
                return res.status(400).json({ message: "Missing required fields" });
            }

            const updatedGoal = await this.goalService.updateGoal(id, {
                title,
                target_amount,
                current_amount: current_amount ?? 0,
                target_date,
            });

            if (!updatedGoal) {
                return res.status(404).json({ message: "Goal not found" });
            }

            res.status(200).json(updatedGoal);
        } catch (e) {
            console.error("Goal update error:", e);
            res.status(500).json({ message: "Internal server error", error: e.message });
        }
    };

    /**
     * Delete a goal.
     * @route DELETE /goals/:id
     */
    delete = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }

            const deleted = await this.goalService.deleteGoal(req.params.id);
            if (!deleted) {
                return res.status(404).json('Goal not found');
            }

            // success case
            return res.status(200).json({ message: "Category deleted successfully." });

        } catch (e) {
            next(e);
        }
    }

    /**
     * Search goals by title.
     * @route GET /goals/search?q=...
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

            const goals = await this.goalService.searchGoals(query, userId);
            res.status(200).json(goals);
        } catch (e) {
            next(e);
        }
    }
    
}

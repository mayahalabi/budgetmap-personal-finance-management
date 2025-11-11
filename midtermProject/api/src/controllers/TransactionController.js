import { validationResult } from 'express-validator';

/**
 * Handles incoming HTTP requests for transaction operations.
 *
 * Validates input, delegates logic to the TransactionService,
 * and sends appropriate JSON responses.
 */
export class TransactionController {

    /**
     * Initializes the controller with a TransactionService instance.
     *
     * @param {Object} transactionService - Service handling transaction business logic.
     * @param {Object} dashboardService - Service used for spending-by-category reports.
     */
    constructor(transactionService) {
        this.transactionService = transactionService;
    }

    /**
     * Validates incoming request data using express-validator.
     *
     * @private
     */
    _validate(req, res) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            res.status(400).json({ errors: errors.array() });
            return true;
        }
        return false;
    }

    /**
     * Retrieves all transactions.
     *
     * @route GET /transactions
     */
    list = async (req, res, next) => {
        try {
            res.json(await this.transactionService.listTransactions());
        } catch (e) {
            next(e);
        }
    };

    /**
     * Retrieves all transactions for the logged-in user.
     *
     * @route GET /transactions/user
     */
    listByUser = async (req, res, next) => {
        try {
            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            const transactions = await this.transactionService.listTransactionsByUser(userId);
            res.status(200).json(transactions);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Retrieves a specific transaction by ID.
     *
     * @route GET /transactions/:id
     */
    get = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            const transaction = await this.transactionService.getTransaction(req.params.id);
            if (!transaction) {
                return res.status(404).json({ message: 'Transaction not found' });
            }
            res.status(200).json(transaction);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Creates a new transaction.
     *
     * @route POST /transactions
     */
    create = async (req, res, next) => {
        try {

            if (this._validate(req, res)) return;

            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            const { description, type, amount, category_id } = req.body;

            // Validate required fields
            if (!description || !type || !amount || !category_id) {
                return res.status(400).json({ message: "Missing required fields" });
            }

            const transactionData = { user_id: userId, description, type, amount, category_id };

            const newTransaction = await this.transactionService.createTransaction(transactionData);

            res.status(201).json(newTransaction);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Updates an existing transaction.
     *
     * @route PUT /transactions/:id
     */
    update = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            const updatedTransaction = await this.transactionService.updateTransaction(req.params.id, req.body);
            if (!updatedTransaction) {
                return res.status(404).json({ message: 'Transaction not found' });
            }
            res.status(201).json(updatedTransaction);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Deletes a transaction by ID.
     *
     * @route DELETE /transactions/:id
     */
    delete = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            const deleted = await this.transactionService.deleteTransaction(req.params.id);
            if (!deleted) {
                return res.status(404).json({ message: 'Transaction not found' });
            }
            res.status(200).json({ message: "Transaction deleted successfully" });
        } catch (e) {
            next(e);
        }
    }

    /**
     * Searches for transactions by keyword.
     *
     * @route GET /transactions/search?q=keyword
     */
    search = async (req, res, next) => {
        try {

            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            const query = req.query.q;
            if (!query || !query.trim()) {
                return res.status(400).json({ message: "Search query is required" });
            }

            const transactions = await this.transactionService.searchTransactions(query, userId);
            res.status(200).json(transactions);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Returns spending totals grouped by category.
     *
     * @route GET /transactions/spending-by-category
     */
    getSpendingByCategory = async (req, res, next) => {
        try {
            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            // Call service to get spending data
            const result = await this.dashboardService.getSpendingByCategory(userId);

            return res.status(200).json(result);
        } catch (e) {
            next(e);
        }
    };

}

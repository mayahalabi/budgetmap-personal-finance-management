import TransactionDTO from '../domain/dto/TransactionDTO.js';

/**
 * Handles transaction logic such as creation,
 * updating, searching, and budget limit alerts.
 */
export class TransactionService {

    constructor(transactionRepository, budgetRepository, userRepository, emailService, notificationService) {
        this.transactionRepository = transactionRepository;
        this.budgetRepository = budgetRepository;
        this.notificationService = notificationService;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    /** Lists all transactions. */
    async listTransactions() {
        return (await this.transactionRepository.findAll()).map(TransactionDTO.fromEntity);
    }

    /** Retrieves a transaction by ID. */
    async getTransaction(id) {
        const transaction = await this.transactionRepository.findById(id);
        return transaction;
    }

    /** Lists all transactions for a specific user. */
    async listTransactionsByUser(userId) {
        const transactions = await this.transactionRepository.findAllByUserId(userId);
        return transactions.map(TransactionDTO.fromEntity);
    }

    /** Creates transaction for specific User. */
    async createTransaction(data) {
        // 1. create transaction
        const transaction = await this.transactionRepository.create(data);

        // Only check for expenses
        if (transaction.type === "expense") {
            const budget = await this.budgetRepository.findByCategory(
                data.user_id,
                data.category_id
            );

            if (!budget) {
                return TransactionDTO.fromEntity(transaction);
            }

            const spent = await this.transactionRepository.sumCategoryThisMonth(
                data.user_id,
                data.category_id
            );

            if (spent > budget.limit_amount) {

                const user = await this.userRepository.findById(data.user_id);

                await this.emailService.sendEmail({
                    to: user.email,
                    subject: "🚨 Budget Limit Exceeded",
                    html: `
                    <h2>Budget Alert</h2>
                    <p>You exceeded your budget for <strong>${budget.category_name}</strong>.</p>
                    <p>Limit: $${budget.limit_amount}</p>
                    <p>Spent: $${spent}</p>
                `
                });
            }
        }

        await this.notificationService.createNotification({
            type: "transaction",
            message: `New transaction created: ${transaction.description}`,
            user_id: data.user_id
        });

        // RETURN THE TRANSACTION
        return TransactionDTO.fromEntity(transaction);

    }

    /** Updates a transaction. */
    async updateTransaction(id, data) {
        const transaction = await this.transactionRepository.update(id, data);
        return transaction ? TransactionDTO.fromEntity(transaction) : null;
    }

    /** Deletes a transaction. */
    async deleteTransaction(id) {
        return await this.transactionRepository.deleteTransaction(id);
    }

    /** Searches transactions by text query. */
    async searchTransactions(query, userId) {
        return this.transactionRepository.search(query, userId);
    }

    /** Calculates total spent for a category in the current month. */
    async sumCategoryThisMonth(id, category_id) {
        return this.transactionRepository.sumCategoryThisMonth(id, category_id);
    }

    /** Spending by Category. */
    async getSpendingByCategory(userId) {
        return this.categoryRepository.getSpendingByCategory(userId);
    }

}

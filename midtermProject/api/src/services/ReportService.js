/**
 * Handles report-related business logic.
 * Delegates data fetching to the ReportRepository.
 */
export class ReportService {

    /**
     * Initializes the ReportService with a ReportRepository instance.
     * 
     * @param {Object} reportRepository - Repository used for report queries.
     */
    constructor(reportRepository) {
        this.reportRepository = reportRepository;
    }

    /**
     * Retrieves the full monthly report for a user.
     * Contains budgets, transactions, and goals for the given month.
     *
     * @param {number|string} userId - The logged-in user's ID.
     * @param {string} date - The month to generate report for (YYYY-MM-01).
     * @returns {Promise<Object>} Monthly report data.
     */
    async getMonthlyReport(userId, date) {
        return this.reportRepository.getMonthlyReport(userId, date);
    }
    
}

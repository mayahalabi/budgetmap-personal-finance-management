import GoalDTO from '../domain/dto/GoalDTO.js';

/**
 * Handles goal management, including creation,
 * updates, email notifications, and user-specific searches.
 */
export class GoalService {

    constructor(goalRepository, userRepository, emailService, notificationService) {
        this.goalRepository = goalRepository;
        this.notificationService = notificationService;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    /** Lists all goals in the system. */
    async listGoals() {
        return (await this.goalRepository.findAll()).map(GoalDTO.fromEntity);
    }

    /** Lists all goals for a specific user. */
    async listGoalsByUser(userId) {
        const goals = await this.goalRepository.findAllByUserId(userId);
        return goals.map(GoalDTO.fromEntity);
    }

    /** Retrieves a goal by ID. */
    async getGoal(id) {
        const goal = await this.goalRepository.findById(id);
        return goal;
    }

    /** Creates a goal for User. */
    async createGoal(data) {
        // Step 1: Create goal
        const goal = await this.goalRepository.create(data);

        // Step 2: Get the user info
        const user = await this.userRepository.findById(data.user_id);

        // Step 3: Send goal creation email
        await this.emailService.sendEmail({
            to: user.email,
            subject: "🎯 New Goal Created!",
            html: `
            <h2>Your New Financial Goal</h2>
            <p><strong>${goal.title}</strong></p>
            <p>Target Amount: $${goal.target_amount}</p>
            <p>Deadline: ${goal.target_date}</p>
            <p>You’ve taken a great step toward building something important.</p>
        `
        });

        // Step 4 Create Notification
        await this.notificationService.createNotification({
            type: "goal",
            message: `🎯 New goal created: ${goal.title}`,
            user_id: data.user_id
        });

        // Step 5: Return the goal to the controller
        return goal;
    }

    /** Updates an existing goal. */
    async updateGoal(id, data) {
        const goal = await this.goalRepository.update(id, data);
        return goal ? GoalDTO.fromEntity(goal) : null;
    }

    /** Deletes a goal by ID. */
    async deleteGoal(id) {
        return await this.goalRepository.delete(id);
    }

    /** Searches goals by keyword for a user. */
    async searchGoals(query, userId) {
        return this.goalRepository.search(query, userId);
    }

}

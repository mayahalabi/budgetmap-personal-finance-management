import { validationResult } from 'express-validator'

/**
 * Handles incoming HTTP requests for user operations.
 * 
 * Validates input, delegates logic to the UserService, 
 * and sends appropriate JSON responses.
 */
export class UserController {
    /**
     * Initializes the controller with a UserService instance.
     * 
     * @param {Object} userService - Service handling user business logic.
     */
    constructor(userService) {
        this.userService = userService;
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
     * Retrieves all users.
     * 
     * @route GET /users
     */
    list = async (req, res, next) => {
        try {
            res.json(await this.userService.listUsers());
        } catch (e) {
            next(e);
        }
    }

    /**
     * Retrieves a specific user by ID.
     * 
     * @route GET /users/:id
     */
    get = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }
            const user = await this.userService.getUser(req.params.id);
            if (!user) {
                return res.status(404).json({ message: 'User not found' })
            }
            res.status(200).json(user)
        } catch (e) {
            next(e);
        }
    }

    /**
     * Creates a new user.
     * 
     * @route POST /users
     */
    create = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            const newUser = await this.userService.createUser(req.body);
            res.status(201).json(newUser);
        } catch (e) {
            next(e);
        }
    }

    /**
     * Updates an existing user.
     * 
     * @route PUT /users/:id
     */
    update = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }

            const updatedUser = await this.userService.updateUser(req.params.id, req.body);
            if (!updatedUser) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(201).json(updatedUser)
        } catch (e) {
            next(e);
        }
    }

    /**
     * Deletes a user by ID.
     * 
     * @route DELETE /users/:id
     */
    delete = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }

            const deleted = await this.userService.deleteUser(req.params.id);
            if (!deleted) {
                return res.status(404).json('User not found');
            }

            res.status(204).send();

        } catch (e) {
            next(e);
        }
    }

    /**
     * Searches for users by name or email.
     * 
     * @route GET /users/search?q=keyword
     */
    search = async (req, res, next) => {
        try {
            const query = req.query.q;
            if (!query) {
                return res.status(400).json({ message: 'Search query is required' });
            }

            const users = await this.userService.searchUsers(query);
            res.json(users);
        } catch (e) {
            next(e);
        }
    }

}
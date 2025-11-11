import { validationResult } from 'express-validator'

/**
 * Handles incoming HTTP requests for category operations.
 *
 * Validates input, delegates logic to the CategoryService,
 * and sends appropriate JSON responses.
 */
export class CategoryController {

    /**
     * Initializes the controller with a CategoryService instance.
     *
     * @param {Object} categoryService - Service handling category business logic.
     */
    constructor(categoryService) {
        this.categoryService = categoryService;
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
     * Retrieves all categories.
     *
     * @route GET /categories
     */
    list = async (req, res, next) => {
        try {
            res.json(await this.categoryService.listCategories());

        } catch (e) {
            next(e);
        }
    }

    /**
     * Retrieves all categories belonging to the logged-in user.
     *
     * @route GET /categories/user
     */
    listByUser = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            // Get user_id from the JWT payload (set by requireAuth middleware)
            const userId = req.user?.user_id;
            if (!userId) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            const categories = await this.categoryService.listCategoriesByUser(userId);
            res.status(200).json(categories);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Retrieves a single category by its ID.
     * Returns 404 if the category does not exist.
     *
     * @route GET /categories/:id
     */
    get = async (req, res, next) => {
        try {
            if (this._validate(req, res)) {
                return;
            }
            const category = await this.categoryService.getCategory(req.params.id);
            if (!category) {
                return res.status(404).json({ message: 'Category not found' })
            }
            res.status(200).json(category)
        } catch (e) {
            next(e);
        }
    }

    /**
     * Creates a new category.
     *
     * @route POST /categories
     */
    create = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            const user_id = req.user?.user_id;
            if (!user_id) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            const { name } = req.body;
            if (!name || !name.trim()) {
                return res.status(400).json({ message: "Category name is required" });
            }

            const category = await this.categoryService.createCategory({ name, user_id });

            res.status(201).json(category);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Updates an existing category.
     *
     * @route PUT /categories/:id
     */
    update = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            const user_id = req.user?.user_id;
            if (!user_id) {
                return res.status(401).json({ message: "Unauthorized" });
            }

            const { name } = req.body;
            if (!name || !name.trim()) {
                return res.status(400).json({ message: "Category name is required" });
            }

            // Manually attach user_id since service doesn’t add it
            const updatedCategory = await this.categoryService.updateCategory(req.params.id, {
                name,
                user_id,
            });

            if (!updatedCategory) {
                return res.status(404).json({ message: "Category not found" });
            }

            res.status(200).json(updatedCategory);
        } catch (e) {
            next(e);
        }
    };

    /**
     * Deletes a category by ID.
     *
     * @route DELETE /categories/:id
     */
    delete = async (req, res, next) => {
        try {
            if (this._validate(req, res)) return;

            const userId = req.user?.user_id;
            const result = await this.categoryService.deleteCategory(req.params.id, userId);

            if (!result.deleted) {
                if (result.reason === "in_use") {
                    return res.status(409).json({
                        message: "Cannot delete category — it is associated with transactions.",
                    });
                }
                if (result.reason === "not_found") {
                    return res.status(404).json({
                        message: "Category not found.",
                    });
                }
            }

            // success case
            return res.status(200).json({ message: "Category deleted successfully." });

        } catch (e) {
            console.error("Delete error:", e);
            return res.status(500).json({ message: "Server error during delete." });
        }
    };

    /**
     * Searches for categories by name.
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

            const categories = await this.categoryService.searchCategories(query, userId);
            res.status(200).json(categories);
        } catch (e) {
            next(e);
        }
    };

}

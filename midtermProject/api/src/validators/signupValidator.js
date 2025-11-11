import { body, validationResult } from "express-validator";

/**
 * Signup Validator
 *
 * Validates incoming registration requests for the `/signup` route.
 * Ensures all required fields are present and formatted correctly
 * before allowing them to reach the controller.
 */
export const signupValidator = [
  body('first_name')
    .trim()
    .notEmpty().withMessage("First name is required.")
    .isLength({ max: 100 }).withMessage("First name cannot exceed 100 characters."),

    body('last_name')
    .trim()
    .notEmpty().withMessage("Last name is required.")
    .isLength({ max: 100 }).withMessage("Last name cannot exceed 100 characters."),

  body('email')
    .trim()
    .isEmail()
    .withMessage("A valid email is required.")
    .normalizeEmail(),

  body('password_hash')
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters long.")
    .matches(/\d/).withMessage("Password must contain at least one number.")
    .matches(/[A-Z]/).withMessage("Password must contain at least one uppercase letter.")
    .matches(/[a-z]/).withMessage("Password must contain at least one lowercase letter."),

  // Validation error handler
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: errors.array()[0].msg,
        errors: errors.array()
      });
    }
    next();
  },
];

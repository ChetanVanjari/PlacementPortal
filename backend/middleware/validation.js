const { body, validationResult } = require('express-validator');

/**
 * Validation Middleware
 * Handles input validation for various routes
 */

/**
 * Validation rules for user registration
 */
exports.validateRegistration = [
    body('email')
        .trim()
        .isEmail()
        .withMessage('Please provide a valid email address')
        .normalizeEmail(),

    body('password')
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters long')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
        .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),

    body('role')
        .isIn(['student', 'recruiter', 'admin'])
        .withMessage('Role must be either student, recruiter, or admin'),

    // Check for validation errors
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }
        next();
    }
];

/**
 * Validation rules for user login
 */
exports.validateLogin = [
    body('email')
        .trim()
        .isEmail()
        .withMessage('Please provide a valid email address')
        .normalizeEmail(),

    body('password')
        .notEmpty()
        .withMessage('Password is required'),

    // Check for validation errors
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }
        next();
    }
];

/**
 * Validation rules for student profile
 */
exports.validateStudentProfile = [
    body('full_name')
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('Full name must be between 2 and 100 characters'),

    body('enrollment_number')
        .trim()
        .notEmpty()
        .withMessage('Enrollment number is required'),

    body('department')
        .trim()
        .notEmpty()
        .withMessage('Department is required'),

    body('graduation_year')
        .isInt({ min: 2000, max: 2100 })
        .withMessage('Graduation year must be between 2000 and 2100'),

    body('cgpa')
        .optional()
        .isFloat({ min: 0.0, max: 10.0 })
        .withMessage('CGPA must be between 0.0 and 10.0'),

    body('phone')
        .optional()
        .matches(/^[0-9+\-\s()]+$/)
        .withMessage('Invalid phone number format'),

    // Check for validation errors
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }
        next();
    }
];

/**
 * Validation rules for recruiter profile
 */
exports.validateRecruiterProfile = [
    body('company_name')
        .trim()
        .isLength({ min: 2, max: 200 })
        .withMessage('Company name must be between 2 and 200 characters'),

    body('contact_person')
        .trim()
        .notEmpty()
        .withMessage('Contact person name is required'),

    body('phone')
        .matches(/^[0-9+\-\s()]+$/)
        .withMessage('Invalid phone number format'),

    body('company_website')
        .optional()
        .isURL()
        .withMessage('Invalid URL format'),

    // Check for validation errors
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }
        next();
    }
];

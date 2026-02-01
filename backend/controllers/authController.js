const db = require('../models');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const { hashPassword, comparePassword } = require('../utils/passwordUtils');
const { generateToken } = require('../utils/jwtUtils');
const { sendWelcomeEmail } = require('../utils/emailService');

const { User, Student, Recruiter } = db;

/**
 * Authentication Controller
 * Handles user registration, login, and authentication
 */

/**
 * Register a new user
 * @route POST /api/auth/register
 * @access Public
 */
exports.register = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return errorResponse(res, 'Email already registered', 409);
        }

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Create user
        const user = await User.create({
            email,
            password: hashedPassword,
            role,
            is_verified: false
        });

        // Create profile based on role
        if (role === 'student') {
            await Student.create({
                user_id: user.id,
                full_name: 'Not Set',
                enrollment_number: `TEMP-${user.id.substring(0, 8)}`,
                department: 'Not Set',
                graduation_year: new Date().getFullYear(),
                is_approved: false
            });
        } else if (role === 'recruiter') {
            await Recruiter.create({
                user_id: user.id,
                company_name: 'Not Set',
                contact_person: 'Not Set',
                phone: '0000000000',
                is_verified: false
            });
        }

        // Send welcome email (non-blocking)
        sendWelcomeEmail(email, role).catch(err => {
            console.error('Failed to send welcome email:', err.message);
        });

        // Return success without token - user should login after registration
        return successResponse(
            res,
            {
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role
                }
            },
            'Registration successful! Please login with your credentials.',
            201
        );
    } catch (error) {
        console.error('Registration error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Login user
 * @route POST /api/auth/login
 * @access Public
 */
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ where: { email } });

        if (!user) {
            return errorResponse(res, 'Invalid email or password', 401);
        }

        // Compare passwords
        const isPasswordValid = await comparePassword(password, user.password);

        if (!isPasswordValid) {
            return errorResponse(res, 'Invalid email or password', 401);
        }

        // Generate JWT token
        const token = generateToken({
            id: user.id,
            email: user.email,
            role: user.role
        });

        return successResponse(
            res,
            {
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role,
                    is_verified: user.is_verified
                }
            },
            'Login successful'
        );
    } catch (error) {
        console.error('Login error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get current user profile
 * @route GET /api/auth/me
 * @access Private
 */
exports.getMe = async (req, res) => {
    try {
        const userId = req.user.id;

        // Find user with profile data
        const user = await User.findByPk(userId, {
            attributes: ['id', 'email', 'role', 'is_verified', 'created_at'],
            include: [
                {
                    model: Student,
                    as: 'studentProfile',
                    required: false
                },
                {
                    model: Recruiter,
                    as: 'recruiterProfile',
                    required: false
                }
            ]
        });

        if (!user) {
            return errorResponse(res, 'User not found', 404);
        }

        return successResponse(res, user, 'User profile retrieved successfully');
    } catch (error) {
        console.error('Get profile error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Logout user (client-side token removal)
 * @route POST /api/auth/logout
 * @access Private
 */
exports.logout = (req, res) => {
    // Since we're using JWT, logout is handled on client-side by removing the token
    // This endpoint is just for consistency
    return successResponse(res, null, 'Logout successful');
};

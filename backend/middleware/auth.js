const { verifyToken } = require('../utils/jwtUtils');
const { errorResponse } = require('../utils/responseHandler');

/**
 * Authentication Middleware
 * Verifies JWT token and attaches user data to request
 */
exports.authenticate = async (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return errorResponse(res, 'No token provided. Authorization denied.', 401);
        }

        // Extract token
        const token = authHeader.substring(7); // Remove 'Bearer ' prefix

        if (!token) {
            return errorResponse(res, 'No token provided. Authorization denied.', 401);
        }

        // Verify token
        const decoded = verifyToken(token);

        // Attach user data to request
        req.user = {
            id: decoded.id,
            email: decoded.email,
            role: decoded.role
        };

        next();
    } catch (error) {
        return errorResponse(res, error.message || 'Invalid token', 401);
    }
};

/**
 * Role-based Authorization Middleware
 * Checks if authenticated user has required role
 * @param {...String} allowedRoles - Roles allowed to access the route
 */
exports.authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return errorResponse(res, 'User not authenticated', 401);
        }

        if (!allowedRoles.includes(req.user.role)) {
            return errorResponse(
                res,
                `Access denied. Required role: ${allowedRoles.join(' or ')}`,
                403
            );
        }

        next();
    };
};

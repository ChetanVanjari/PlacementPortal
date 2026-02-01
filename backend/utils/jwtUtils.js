const jwt = require('jsonwebtoken');
const { jwtSecret, jwtExpire } = require('../config/auth');

/**
 * JWT Token Utility Functions
 * Handles JWT token generation and verification
 */

/**
 * Generate JWT token for user
 * @param {Object} payload - User data to include in token (id, email, role)
 * @returns {String} JWT token
 */
exports.generateToken = (payload) => {
    try {
        const token = jwt.sign(payload, jwtSecret, {
            expiresIn: jwtExpire
        });
        return token;
    } catch (error) {
        throw new Error('Error generating token: ' + error.message);
    }
};

/**
 * Verify JWT token
 * @param {String} token - JWT token to verify
 * @returns {Object} Decoded token payload
 */
exports.verifyToken = (token) => {
    try {
        const decoded = jwt.verify(token, jwtSecret);
        return decoded;
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            throw new Error('Token has expired');
        } else if (error.name === 'JsonWebTokenError') {
            throw new Error('Invalid token');
        } else {
            throw new Error('Token verification failed: ' + error.message);
        }
    }
};

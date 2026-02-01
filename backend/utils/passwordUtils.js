const bcrypt = require('bcryptjs');
const { bcryptRounds } = require('../config/auth');

/**
 * Password Utility Functions
 * Handles password hashing and comparison using bcrypt
 */

/**
 * Hash a plain text password
 * @param {String} password - Plain text password
 * @returns {Promise<String>} Hashed password
 */
exports.hashPassword = async (password) => {
    try {
        const salt = await bcrypt.genSalt(bcryptRounds);
        const hashedPassword = await bcrypt.hash(password, salt);
        return hashedPassword;
    } catch (error) {
        throw new Error('Error hashing password: ' + error.message);
    }
};

/**
 * Compare plain text password with hashed password
 * @param {String} password - Plain text password
 * @param {String} hashedPassword - Hashed password from database
 * @returns {Promise<Boolean>} True if passwords match
 */
exports.comparePassword = async (password, hashedPassword) => {
    try {
        const isMatch = await bcrypt.compare(password, hashedPassword);
        return isMatch;
    } catch (error) {
        throw new Error('Error comparing passwords: ' + error.message);
    }
};

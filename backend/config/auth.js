require('dotenv').config();

/**
 * JWT configuration
 */
module.exports = {
    jwtSecret: process.env.JWT_SECRET,
    jwtExpire: process.env.JWT_EXPIRE || '7d',

    // Bcrypt configuration
    bcryptRounds: 10
};

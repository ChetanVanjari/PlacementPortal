const { successResponse } = require('../utils/responseHandler');

/**
 * Test Controller
 * Provides test endpoints for verifying server functionality
 */

/**
 * Health check endpoint
 * @route GET /api/test/health
 * @access Public
 */
exports.healthCheck = (req, res) => {
    return successResponse(res, {
        status: 'Server is running',
        environment: process.env.NODE_ENV,
        timestamp: new Date().toISOString()
    }, 'Health check successful');
};

/**
 * API test endpoint
 * @route GET /api/test
 * @access Public
 */
exports.testEndpoint = (req, res) => {
    return successResponse(res, {
        message: 'Backend API is working correctly',
        version: '1.0.0'
    }, 'Test endpoint successful');
};

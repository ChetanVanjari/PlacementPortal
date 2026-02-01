const express = require('express');
const router = express.Router();
const testController = require('../controllers/testController');

/**
 * Test Routes
 * @route /api/test
 */

router.get('/health', testController.healthCheck);
router.get('/', testController.testEndpoint);

module.exports = router;

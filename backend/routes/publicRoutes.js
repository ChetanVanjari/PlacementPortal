const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');

/**
 * Public Routes
 * @route /api/public
 * No authentication required
 */

// Placement gallery routes
router.get('/placement-gallery', publicController.getPlacementGallery);
router.get('/placements/:year', publicController.getPlacementsByYear);
router.get('/placement-years', publicController.getPlacementYears);

module.exports = router;

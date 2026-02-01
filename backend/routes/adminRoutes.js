const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/auth');

/**
 * Admin Routes
 * @route /api/admin
 * All routes require authentication and admin role
 */

// Apply authentication and authorization to all routes
router.use(authenticate);
router.use(authorize('admin'));

// Student management
router.get('/students', adminController.getPendingStudents);
router.get('/students/all', adminController.getAllStudents);
router.put('/students/:id/approve', adminController.approveStudent);

// Recruiter management
router.get('/recruiters', adminController.getPendingRecruiters);
router.put('/recruiters/:id/verify', adminController.verifyRecruiter);

// Job management
router.get('/jobs', adminController.getPendingJobs);
router.put('/jobs/:id/approve', adminController.approveJob);

// Placement management
router.post('/placements', adminController.createPlacement);
router.get('/placements', adminController.getPlacements);
router.put('/placements/:id', adminController.updatePlacement);
router.delete('/placements/:id', adminController.deletePlacement);

// Dashboard statistics
router.get('/stats', adminController.getStats);

module.exports = router;

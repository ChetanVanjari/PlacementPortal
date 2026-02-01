const express = require('express');
const router = express.Router();
const recruiterController = require('../controllers/recruiterController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateRecruiterProfile } = require('../middleware/validation');

/**
 * Recruiter Routes
 * @route /api/recruiters
 * All routes require authentication and recruiter role
 */

// Apply authentication and authorization to all routes
router.use(authenticate);
router.use(authorize('recruiter'));

// Profile routes
router.get('/profile', recruiterController.getProfile);
router.put('/profile', validateRecruiterProfile, recruiterController.updateProfile);

// Job management routes
router.post('/jobs', recruiterController.createJob);
router.get('/jobs', recruiterController.getJobs);
router.put('/jobs/:id', recruiterController.updateJob);
router.delete('/jobs/:id', recruiterController.deleteJob);

// Application management routes
router.get('/jobs/:id/applications', recruiterController.getJobApplications);
router.put('/applications/:id/status', recruiterController.updateApplicationStatus);

// Interview scheduling
router.post('/interviews', recruiterController.scheduleInterview);

module.exports = router;

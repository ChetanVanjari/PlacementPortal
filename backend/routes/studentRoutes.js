const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { authenticate, authorize } = require('../middleware/auth');
const { uploadResume, uploadPhoto } = require('../middleware/upload');
const { validateStudentProfile } = require('../middleware/validation');

/**
 * Student Routes
 * @route /api/students
 * All routes require authentication and student role
 */

// Apply authentication and authorization to all routes
router.use(authenticate);
router.use(authorize('student'));

// File upload routes
router.post('/upload-resume', uploadResume, studentController.uploadResume);
router.post('/upload-photo', uploadPhoto, studentController.uploadPhoto);

// Profile routes
router.get('/profile', studentController.getProfile);
router.put('/profile', validateStudentProfile, studentController.updateProfile);

// Job browsing routes
router.get('/jobs', studentController.getJobs);
router.get('/jobs/:id', studentController.getJobById);

// Application routes
router.post('/apply/:jobId', studentController.applyForJob);
router.get('/applications', studentController.getApplications);
router.get('/interviews', studentController.getInterviews);

module.exports = router;

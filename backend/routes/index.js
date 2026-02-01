const express = require('express');
const testRoutes = require('./testRoutes');
const authRoutes = require('./authRoutes');
const studentRoutes = require('./studentRoutes');
const recruiterRoutes = require('./recruiterRoutes');
const adminRoutes = require('./adminRoutes');
const publicRoutes = require('./publicRoutes');

const router = express.Router();

/**
 * Main API Router
 * Aggregates all route modules
 */

// Test routes
router.use('/test', testRoutes);

// Authentication routes
router.use('/auth', authRoutes);

// Student routes
router.use('/students', studentRoutes);

// Recruiter routes
router.use('/recruiters', recruiterRoutes);

// Admin routes
router.use('/admin', adminRoutes);

// Public routes (no auth required)
router.use('/public', publicRoutes);

module.exports = router;

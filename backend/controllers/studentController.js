const db = require('../models');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const { generateFileUrl } = require('../utils/fileHelper');
const { deleteFile } = require('../middleware/upload');
const path = require('path');

const { Student } = db;

/**
 * Student Controller
 * Handles student-specific operations
 */

/**
 * Upload resume
 * @route POST /api/students/upload-resume
 * @access Private (Student only)
 */
exports.uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return errorResponse(res, 'No file uploaded', 400);
        }

        const userId = req.user.id;

        // Get student profile
        const student = await Student.findOne({ where: { user_id: userId } });

        if (!student) {
            // Delete uploaded file if student not found
            deleteFile(req.file.path);
            return errorResponse(res, 'Student profile not found', 404);
        }

        // Delete old resume if exists
        if (student.resume_url) {
            const oldFilePath = path.join(__dirname, '..', student.resume_url);
            deleteFile(oldFilePath);
        }

        // Generate file URL
        const fileUrl = generateFileUrl(`uploads/resumes/${req.file.filename}`);

        // Update student record
        await student.update({ resume_url: fileUrl });

        return successResponse(
            res,
            {
                filename: req.file.filename,
                originalname: req.file.originalname,
                size: req.file.size,
                url: fileUrl
            },
            'Resume uploaded successfully',
            200
        );
    } catch (error) {
        // Delete uploaded file on error
        if (req.file) {
            deleteFile(req.file.path);
        }
        console.error('Resume upload error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Upload photo
 * @route POST /api/students/upload-photo
 * @access Private (Student only)
 */
exports.uploadPhoto = async (req, res) => {
    try {
        if (!req.file) {
            return errorResponse(res, 'No file uploaded', 400);
        }

        const userId = req.user.id;

        // Get student profile
        const student = await Student.findOne({ where: { user_id: userId } });

        if (!student) {
            // Delete uploaded file if student not found
            deleteFile(req.file.path);
            return errorResponse(res, 'Student profile not found', 404);
        }

        // Delete old photo if exists
        if (student.photo_url) {
            const oldFilePath = path.join(__dirname, '..', student.photo_url);
            deleteFile(oldFilePath);
        }

        // Generate file URL
        const fileUrl = generateFileUrl(`uploads/photos/${req.file.filename}`);

        // Update student record
        await student.update({ photo_url: fileUrl });

        return successResponse(
            res,
            {
                filename: req.file.filename,
                originalname: req.file.originalname,
                size: req.file.size,
                url: fileUrl
            },
            'Photo uploaded successfully',
            200
        );
    } catch (error) {
        // Delete uploaded file on error
        if (req.file) {
            deleteFile(req.file.path);
        }
        console.error('Photo upload error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get student profile
 * @route GET /api/students/profile
 * @access Private (Student only)
 */
exports.getProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const student = await Student.findOne({
            where: { user_id: userId }
        });

        if (!student) {
            return errorResponse(res, 'Student profile not found', 404);
        }

        return successResponse(res, student, 'Profile retrieved successfully');
    } catch (error) {
        console.error('Get profile error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Update student profile
 * @route PUT /api/students/profile
 * @access Private (Student only)
 */
exports.updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const {
            full_name,
            enrollment_number,
            department,
            graduation_year,
            cgpa,
            phone,
            skills
        } = req.body;

        const student = await Student.findOne({ where: { user_id: userId } });

        if (!student) {
            return errorResponse(res, 'Student profile not found', 404);
        }

        // Update student record
        await student.update({
            full_name,
            enrollment_number,
            department,
            graduation_year,
            cgpa,
            phone,
            skills
        });

        return successResponse(res, student, 'Profile updated successfully');
    } catch (error) {
        console.error('Update profile error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get all approved jobs with filters
 * @route GET /api/students/jobs
 * @access Private (Student only)
 */
exports.getJobs = async (req, res) => {
    try {
        const { Job, Recruiter } = db;
        const { checkEligibility, buildJobFilters } = require('../utils/eligibilityHelper');

        // Get filters from query params
        const filters = {
            search: req.query.search,
            job_type: req.query.job_type,
            location: req.query.location,
            min_package: req.query.min_package
        };

        const where = buildJobFilters(filters);

        // Get jobs with recruiter info
        const jobs = await Job.findAll({
            where,
            include: [{
                model: Recruiter,
                as: 'recruiter',
                attributes: ['company_name', 'company_website']
            }],
            order: [['created_at', 'DESC']]
        });

        // Get current student for eligibility check
        const student = await Student.findOne({
            where: { user_id: req.user.id }
        });

        // Add eligibility info to each job
        const jobsWithEligibility = jobs.map(job => {
            const eligibility = checkEligibility(student, job);
            return {
                ...job.toJSON(),
                eligibility
            };
        });

        return successResponse(res, jobsWithEligibility, 'Jobs retrieved successfully');
    } catch (error) {
        console.error('Get jobs error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get job details by ID
 * @route GET /api/students/jobs/:id
 * @access Private (Student only)
 */
exports.getJobById = async (req, res) => {
    try {
        const { Job, Recruiter, Application } = db;
        const { checkEligibility } = require('../utils/eligibilityHelper');
        const jobId = req.params.id;

        const job = await Job.findByPk(jobId, {
            include: [{
                model: Recruiter,
                as: 'recruiter',
                attributes: ['company_name', 'company_website', 'contact_person', 'phone']
            }]
        });

        if (!job) {
            return errorResponse(res, 'Job not found', 404);
        }

        if (job.status !== 'approved') {
            return errorResponse(res, 'This job is not available', 403);
        }

        // Get student
        const student = await Student.findOne({
            where: { user_id: req.user.id }
        });

        // Check eligibility
        const eligibility = checkEligibility(student, job);

        // Check if already applied
        const existingApplication = await Application.findOne({
            where: { job_id: jobId, student_id: student.id }
        });

        const jobData = {
            ...job.toJSON(),
            eligibility,
            has_applied: !!existingApplication,
            application_status: existingApplication ? existingApplication.status : null
        };

        return successResponse(res, jobData, 'Job details retrieved successfully');
    } catch (error) {
        console.error('Get job by ID error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Apply for a job
 * @route POST /api/students/apply/:jobId
 * @access Private (Student only)
 */
exports.applyForJob = async (req, res) => {
    try {
        const { Job, Application } = db;
        const { checkEligibility } = require('../utils/eligibilityHelper');
        const jobId = req.params.jobId;

        // Get job
        const job = await Job.findByPk(jobId);

        if (!job) {
            return errorResponse(res, 'Job not found', 404);
        }

        if (job.status !== 'approved') {
            return errorResponse(res, 'This job is not accepting applications', 403);
        }

        // Check if application deadline passed
        if (job.application_deadline) {
            const deadline = new Date(job.application_deadline);
            if (deadline < new Date()) {
                return errorResponse(res, 'Application deadline has passed', 403);
            }
        }

        // Get student
        const student = await Student.findOne({
            where: { user_id: req.user.id }
        });

        // Check eligibility
        const eligibility = checkEligibility(student, job);
        if (!eligibility.eligible) {
            return errorResponse(res, 'You are not eligible for this job', 403, eligibility.reasons);
        }

        // Check if already applied
        const existingApplication = await Application.findOne({
            where: { job_id: jobId, student_id: student.id }
        });

        if (existingApplication) {
            return errorResponse(res, 'You have already applied for this job', 409);
        }

        // Create application
        const application = await Application.create({
            job_id: jobId,
            student_id: student.id,
            status: 'applied'
        });

        return successResponse(
            res,
            application,
            'Application submitted successfully',
            201
        );
    } catch (error) {
        console.error('Apply for job error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get student's applications
 * @route GET /api/students/applications
 * @access Private (Student only)
 */
exports.getApplications = async (req, res) => {
    try {
        const { Application, Job, Recruiter } = db;

        const student = await Student.findOne({
            where: { user_id: req.user.id }
        });

        const applications = await Application.findAll({
            where: { student_id: student.id },
            include: [{
                model: Job,
                as: 'job',
                include: [{
                    model: Recruiter,
                    as: 'recruiter',
                    attributes: ['company_name']
                }]
            }],
            order: [['applied_at', 'DESC']]
        });

        return successResponse(res, applications, 'Applications retrieved successfully');
    } catch (error) {
        console.error('Get applications error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get student's scheduled interviews
 * @route GET /api/students/interviews
 * @access Private (Student only)
 */
exports.getInterviews = async (req, res) => {
    try {
        const { Interview, Application, Job, Recruiter } = db;

        const student = await Student.findOne({
            where: { user_id: req.user.id }
        });

        // Get all interviews for this student's applications
        const interviews = await Interview.findAll({
            include: [{
                model: Application,
                as: 'application',
                where: { student_id: student.id },
                include: [{
                    model: Job,
                    as: 'job',
                    include: [{
                        model: Recruiter,
                        as: 'recruiter',
                        attributes: ['company_name', 'contact_person', 'phone']
                    }]
                }]
            }],
            order: [['interview_date', 'ASC'], ['interview_time', 'ASC']]
        });

        return successResponse(res, interviews, 'Interviews retrieved successfully');
    } catch (error) {
        console.error('Get interviews error:', error);
        return errorResponse(res, error.message, 500);
    }
};

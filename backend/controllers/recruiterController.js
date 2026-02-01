const db = require('../models');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const { sendApplicationStatusEmail, sendInterviewEmail } = require('../utils/emailService');

const { Recruiter, Job, Application, Student, User, Interview } = db;

/**
 * Recruiter Controller
 * Handles recruiter-specific operations
 */

/**
 * Get recruiter profile
 * @route GET /api/recruiters/profile
 * @access Private (Recruiter only)
 */
exports.getProfile = async (req, res) => {
    try {
        const userId = req.user.id;

        const recruiter = await Recruiter.findOne({
            where: { user_id: userId }
        });

        if (!recruiter) {
            return errorResponse(res, 'Recruiter profile not found', 404);
        }

        return successResponse(res, recruiter, 'Profile retrieved successfully');
    } catch (error) {
        console.error('Get recruiter profile error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Update recruiter profile
 * @route PUT /api/recruiters/profile
 * @access Private (Recruiter only)
 */
exports.updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { company_name, company_website, contact_person, designation, phone } = req.body;

        const recruiter = await Recruiter.findOne({ where: { user_id: userId } });

        if (!recruiter) {
            return errorResponse(res, 'Recruiter profile not found', 404);
        }

        await recruiter.update({
            company_name,
            company_website,
            contact_person,
            designation,
            phone
        });

        return successResponse(res, recruiter, 'Profile updated successfully');
    } catch (error) {
        console.error('Update recruiter profile error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Create job posting
 * @route POST /api/recruiters/jobs
 * @access Private (Recruiter only)
 */
exports.createJob = async (req, res) => {
    try {
        const userId = req.user.id;
        const {
            title,
            description,
            job_type,
            location,
            package: jobPackage,
            ctc,
            eligibility_criteria,
            required_skills,
            application_deadline
        } = req.body;

        const recruiter = await Recruiter.findOne({ where: { user_id: userId } });

        if (!recruiter) {
            return errorResponse(res, 'Recruiter profile not found', 404);
        }

        if (!recruiter.is_verified) {
            return errorResponse(res, 'Your profile must be verified by admin before posting jobs', 403);
        }

        const job = await Job.create({
            recruiter_id: recruiter.id,
            title,
            description,
            job_type,
            location,
            package: jobPackage,
            ctc,
            eligibility_criteria,
            required_skills,
            application_deadline,
            status: 'pending' // Jobs require admin approval
        });

        return successResponse(res, job, 'Job posted successfully. Awaiting admin approval.', 201);
    } catch (error) {
        console.error('Create job error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get all jobs posted by recruiter
 * @route GET /api/recruiters/jobs
 * @access Private (Recruiter only)
 */
exports.getJobs = async (req, res) => {
    try {
        const userId = req.user.id;

        const recruiter = await Recruiter.findOne({ where: { user_id: userId } });

        const jobs = await Job.findAll({
            where: { recruiter_id: recruiter.id },
            include: [{
                model: Application,
                as: 'applications',
                attributes: ['id', 'status'],
                separate: true
            }],
            order: [['created_at', 'DESC']]
        });

        // Add application count to each job
        const jobsWithStats = jobs.map(job => ({
            ...job.toJSON(),
            application_count: job.applications.length
        }));

        return successResponse(res, jobsWithStats, 'Jobs retrieved successfully');
    } catch (error) {
        console.error('Get recruiter jobs error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Update job posting
 * @route PUT /api/recruiters/jobs/:id
 * @access Private (Recruiter only)
 */
exports.updateJob = async (req, res) => {
    try {
        const userId = req.user.id;
        const jobId = req.params.id;
        const {
            title,
            description,
            job_type,
            location,
            package: jobPackage,
            ctc,
            eligibility_criteria,
            required_skills,
            application_deadline
        } = req.body;

        const recruiter = await Recruiter.findOne({ where: { user_id: userId } });

        const job = await Job.findOne({
            where: { id: jobId, recruiter_id: recruiter.id }
        });

        if (!job) {
            return errorResponse(res, 'Job not found or you do not have permission to edit it', 404);
        }

        await job.update({
            title,
            description,
            job_type,
            location,
            package: jobPackage,
            ctc,
            eligibility_criteria,
            required_skills,
            application_deadline
        });

        return successResponse(res, job, 'Job updated successfully');
    } catch (error) {
        console.error('Update job error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Delete job posting
 * @route DELETE /api/recruiters/jobs/:id
 * @access Private (Recruiter only)
 */
exports.deleteJob = async (req, res) => {
    try {
        const userId = req.user.id;
        const jobId = req.params.id;

        const recruiter = await Recruiter.findOne({ where: { user_id: userId } });

        const job = await Job.findOne({
            where: { id: jobId, recruiter_id: recruiter.id }
        });

        if (!job) {
            return errorResponse(res, 'Job not found or you do not have permission to delete it', 404);
        }

        await job.destroy();

        return successResponse(res, null, 'Job deleted successfully');
    } catch (error) {
        console.error('Delete job error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get applications for a specific job
 * @route GET /api/recruiters/jobs/:id/applications
 * @access Private (Recruiter only)
 */
exports.getJobApplications = async (req, res) => {
    try {
        const userId = req.user.id;
        const jobId = req.params.id;

        const recruiter = await Recruiter.findOne({ where: { user_id: userId } });

        // Verify job belongs to this recruiter
        const job = await Job.findOne({
            where: { id: jobId, recruiter_id: recruiter.id }
        });

        if (!job) {
            return errorResponse(res, 'Job not found or you do not have permission to view it', 404);
        }

        const applications = await Application.findAll({
            where: { job_id: jobId },
            include: [{
                model: Student,
                as: 'student',
                attributes: ['id', 'full_name', 'enrollment_number', 'department', 'graduation_year', 'cgpa', 'phone', 'resume_url', 'skills']
            }],
            order: [['applied_at', 'DESC']]
        });

        return successResponse(res, applications, 'Applications retrieved successfully');
    } catch (error) {
        console.error('Get job applications error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Update application status
 * @route PUT /api/recruiters/applications/:id/status
 * @access Private (Recruiter only)
 */
exports.updateApplicationStatus = async (req, res) => {
    try {
        const userId = req.user.id;
        const applicationId = req.params.id;
        const { status } = req.body;

        if (!['applied', 'shortlisted', 'rejected', 'selected'].includes(status)) {
            return errorResponse(res, 'Invalid status. Must be: applied, shortlisted, rejected, or selected', 400);
        }

        const recruiter = await Recruiter.findOne({
            where: { user_id: userId },
            include: [{
                model: User,
                as: 'user',
                attributes: ['email']
            }]
        });

        // Get application with job and student details to verify ownership and get email
        const application = await Application.findOne({
            where: { id: applicationId },
            include: [
                {
                    model: Job,
                    as: 'job',
                    where: { recruiter_id: recruiter.id }
                },
                {
                    model: Student,
                    as: 'student',
                    include: [{
                        model: User,
                        as: 'user',
                        attributes: ['email']
                    }]
                }
            ]
        });

        if (!application) {
            return errorResponse(res, 'Application not found or you do not have permission to update it', 404);
        }

        await application.update({ status });

        // Send email notification for status change (except 'applied')
        if (['shortlisted', 'rejected', 'selected'].includes(status)) {
            const studentEmail = application.student?.user?.email;
            const studentName = application.student?.full_name || 'Student';
            const jobTitle = application.job?.title || 'Position';
            const companyName = recruiter.company_name || 'Company';

            if (studentEmail) {
                sendApplicationStatusEmail(studentEmail, studentName, jobTitle, companyName, status)
                    .catch(err => console.error('Failed to send status email:', err.message));
            }
        }

        return successResponse(res, application, 'Application status updated successfully');
    } catch (error) {
        console.error('Update application status error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Schedule interview
 * @route POST /api/recruiters/interviews
 * @access Private (Recruiter only)
 */
exports.scheduleInterview = async (req, res) => {
    try {
        const userId = req.user.id;
        const {
            application_id,
            interview_date,
            interview_time,
            interview_mode,
            interview_link,
            location
        } = req.body;

        const recruiter = await Recruiter.findOne({
            where: { user_id: userId },
            include: [{
                model: User,
                as: 'user',
                attributes: ['email']
            }]
        });

        // Verify application belongs to recruiter's job and get student details
        const application = await Application.findOne({
            where: { id: application_id },
            include: [
                {
                    model: Job,
                    as: 'job',
                    where: { recruiter_id: recruiter.id }
                },
                {
                    model: Student,
                    as: 'student',
                    include: [{
                        model: User,
                        as: 'user',
                        attributes: ['email']
                    }]
                }
            ]
        });

        if (!application) {
            return errorResponse(res, 'Application not found or you do not have permission', 404);
        }

        const interview = await Interview.create({
            application_id,
            interview_date,
            interview_time,
            interview_mode,
            interview_link,
            location,
            status: 'scheduled'
        });

        // Send interview scheduled email
        const studentEmail = application.student?.user?.email;
        const studentName = application.student?.full_name || 'Student';
        const jobTitle = application.job?.title || 'Position';
        const companyName = recruiter.company_name || 'Company';

        if (studentEmail) {
            sendInterviewEmail(
                studentEmail,
                studentName,
                jobTitle,
                companyName,
                interview_date,
                interview_time,
                interview_mode,
                interview_link,
                location
            ).catch(err => console.error('Failed to send interview email:', err.message));
        }

        return successResponse(res, interview, 'Interview scheduled successfully', 201);
    } catch (error) {
        console.error('Schedule interview error:', error);
        return errorResponse(res, error.message, 500);
    }
};

const db = require('../models');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const { Op } = require('sequelize');
const { sendApprovalStatusEmail } = require('../utils/emailService');

const { Student, Recruiter, Job, Application, Placement, User } = db;

/**
 * Admin Controller
 * Handles administrative operations
 */

/**
 * Get pending student approvals
 * @route GET /api/admin/students
 * @access Private (Admin only)
 */
exports.getPendingStudents = async (req, res) => {
    try {
        const students = await Student.findAll({
            where: { is_approved: false },
            include: [{
                model: User,
                as: 'user',
                attributes: ['email', 'created_at']
            }],
            order: [['created_at', 'DESC']]
        });

        return successResponse(res, students, 'Pending students retrieved successfully');
    } catch (error) {
        console.error('Get pending students error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Approve/reject student
 * @route PUT /api/admin/students/:id/approve
 * @access Private (Admin only)
 */
exports.approveStudent = async (req, res) => {
    try {
        const studentId = req.params.id;
        const { is_approved } = req.body;

        // Get student with user details for email
        const student = await Student.findByPk(studentId, {
            include: [{
                model: User,
                as: 'user',
                attributes: ['email']
            }]
        });

        if (!student) {
            return errorResponse(res, 'Student not found', 404);
        }

        await student.update({ is_approved });

        // Send approval status email
        const studentEmail = student.user?.email;
        const studentName = student.full_name || 'Student';

        console.log(`[Admin] Sending approval email: to=${studentEmail}, name=${studentName}, approved=${is_approved}`);

        if (studentEmail) {
            sendApprovalStatusEmail(studentEmail, studentName, is_approved)
                .catch(err => console.error('Failed to send approval email:', err.message));
        } else {
            console.log('[Admin] No student email found, skipping email');
        }

        const message = is_approved ? 'Student approved successfully' : 'Student rejected';
        return successResponse(res, student, message);
    } catch (error) {
        console.error('Approve student error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get pending recruiter verifications
 * @route GET /api/admin/recruiters
 * @access Private (Admin only)
 */
exports.getPendingRecruiters = async (req, res) => {
    try {
        const recruiters = await Recruiter.findAll({
            where: { is_verified: false },
            include: [{
                model: User,
                as: 'user',
                attributes: ['email', 'created_at']
            }],
            order: [['created_at', 'DESC']]
        });

        return successResponse(res, recruiters, 'Pending recruiters retrieved successfully');
    } catch (error) {
        console.error('Get pending recruiters error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Verify/reject recruiter
 * @route PUT /api/admin/recruiters/:id/verify
 * @access Private (Admin only)
 */
exports.verifyRecruiter = async (req, res) => {
    try {
        const recruiterId = req.params.id;
        const { is_verified } = req.body;

        const recruiter = await Recruiter.findByPk(recruiterId);

        if (!recruiter) {
            return errorResponse(res, 'Recruiter not found', 404);
        }

        await recruiter.update({ is_verified });

        const message = is_verified ? 'Recruiter verified successfully' : 'Recruiter rejected';
        return successResponse(res, recruiter, message);
    } catch (error) {
        console.error('Verify recruiter error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get pending job approvals
 * @route GET /api/admin/jobs
 * @access Private (Admin only)
 */
exports.getPendingJobs = async (req, res) => {
    try {
        const jobs = await Job.findAll({
            where: { status: 'pending' },
            include: [{
                model: Recruiter,
                as: 'recruiter',
                attributes: ['company_name', 'contact_person']
            }],
            order: [['created_at', 'DESC']]
        });

        return successResponse(res, jobs, 'Pending jobs retrieved successfully');
    } catch (error) {
        console.error('Get pending jobs error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Approve/reject job
 * @route PUT /api/admin/jobs/:id/approve
 * @access Private (Admin only)
 */
exports.approveJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const { status } = req.body; // approved, rejected, or closed

        if (!['approved', 'rejected', 'closed'].includes(status)) {
            return errorResponse(res, 'Invalid status. Must be: approved, rejected, or closed', 400);
        }

        const job = await Job.findByPk(jobId);

        if (!job) {
            return errorResponse(res, 'Job not found', 404);
        }

        await job.update({ status });

        return successResponse(res, job, `Job ${status} successfully`);
    } catch (error) {
        console.error('Approve job error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Create placement record
 * @route POST /api/admin/placements
 * @access Private (Admin only)
 */
exports.createPlacement = async (req, res) => {
    try {
        const {
            student_id,
            job_id,
            company_name,
            package: placementPackage,
            placement_year,
            is_featured,
            student_name: manualName,
            department: manualDept
        } = req.body;

        // Validate required fields
        if (!company_name || !placementPackage) {
            return errorResponse(res, 'Company name and package are required', 400);
        }

        let studentPhotoUrl = null;
        let validStudentId = null;
        let finalStudentName = manualName || null;
        let finalDepartment = manualDept || null;

        // If student_id is provided, verify it exists or find by enrollment
        if (student_id) {
            // Check if it's a valid UUID format
            const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(student_id);
            
            let student = null;
            if (isUUID) {
                student = await Student.findByPk(student_id);
            } else {
                // If not UUID, assume it's an enrollment number
                student = await Student.findOne({ where: { enrollment_number: student_id } });
            }

            if (student) {
                validStudentId = student.id;
                studentPhotoUrl = student.photo_url;
                finalStudentName = student.full_name;
                finalDepartment = student.department;
            }
        }

        const placement = await Placement.create({
            student_id: validStudentId,
            job_id: job_id || null,
            company_name,
            student_name: finalStudentName,
            department: finalDepartment,
            package: placementPackage,
            placement_year: placement_year || new Date().getFullYear(),
            student_photo_url: studentPhotoUrl,
            is_featured: is_featured || false
        });

        return successResponse(res, placement, 'Placement record created successfully', 201);
    } catch (error) {
        console.error('Create placement error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get all placements (for gallery)
 * @route GET /api/admin/placements
 * @access Private (Admin only)
 */
exports.getPlacements = async (req, res) => {
    try {
        const { year, featured } = req.query;

        const where = {};
        if (year) {
            where.placement_year = parseInt(year);
        }
        if (featured === 'true') {
            where.is_featured = true;
        }

        const placements = await Placement.findAll({
            where,
            include: [{
                model: Student,
                as: 'student',
                attributes: ['full_name', 'department', 'graduation_year']
            }],
            order: [['placement_year', 'DESC'], ['package', 'DESC']]
        });

        return successResponse(res, placements, 'Placements retrieved successfully');
    } catch (error) {
        console.error('Get placements error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get dashboard statistics
 * @route GET /api/admin/stats
 * @access Private (Admin only)
 */
exports.getStats = async (req, res) => {
    try {
        const stats = {
            students: {
                total: await Student.count(),
                approved: await Student.count({ where: { is_approved: true } }),
                pending: await Student.count({ where: { is_approved: false } })
            },
            recruiters: {
                total: await Recruiter.count(),
                verified: await Recruiter.count({ where: { is_verified: true } }),
                pending: await Recruiter.count({ where: { is_verified: false } })
            },
            jobs: {
                total: await Job.count(),
                approved: await Job.count({ where: { status: 'approved' } }),
                pending: await Job.count({ where: { status: 'pending' } }),
                closed: await Job.count({ where: { status: 'closed' } })
            },
            applications: {
                total: await Application.count(),
                applied: await Application.count({ where: { status: 'applied' } }),
                shortlisted: await Application.count({ where: { status: 'shortlisted' } }),
                selected: await Application.count({ where: { status: 'selected' } }),
                rejected: await Application.count({ where: { status: 'rejected' } })
            },
            placements: {
                total: await Placement.count(),
                current_year: await Placement.count({
                    where: { placement_year: new Date().getFullYear() }
                }),
                featured: await Placement.count({ where: { is_featured: true } })
            }
        };

        return successResponse(res, stats, 'Statistics retrieved successfully');
    } catch (error) {
        console.error('Get stats error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get all students (with filters)
 * @route GET /api/admin/students/all
 * @access Private (Admin only)
 */
exports.getAllStudents = async (req, res) => {
    try {
        const { department, year, approved } = req.query;

        const where = {};
        if (department) {
            where.department = department;
        }
        if (year) {
            where.graduation_year = parseInt(year);
        }
        if (approved !== undefined) {
            where.is_approved = approved === 'true';
        }

        const students = await Student.findAll({
            where,
            include: [{
                model: User,
                as: 'user',
                attributes: ['email']
            }],
            order: [['full_name', 'ASC']]
        });

        return successResponse(res, students, 'Students retrieved successfully');
    } catch (error) {
        console.error('Get all students error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Update placement record
 * @route PUT /api/admin/placements/:id
 * @access Private (Admin only)
 */
exports.updatePlacement = async (req, res) => {
    try {
        const placementId = req.params.id;
        const {
            company_name,
            package: placementPackage,
            placement_year,
            is_featured
        } = req.body;

        const placement = await Placement.findByPk(placementId);

        if (!placement) {
            return errorResponse(res, 'Placement not found', 404);
        }

        await placement.update({
            company_name,
            package: placementPackage,
            placement_year,
            is_featured
        });

        return successResponse(res, placement, 'Placement updated successfully');
    } catch (error) {
        console.error('Update placement error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Delete placement record
 * @route DELETE /api/admin/placements/:id
 * @access Private (Admin only)
 */
exports.deletePlacement = async (req, res) => {
    try {
        const placementId = req.params.id;

        const placement = await Placement.findByPk(placementId);

        if (!placement) {
            return errorResponse(res, 'Placement not found', 404);
        }

        await placement.destroy();

        return successResponse(res, null, 'Placement deleted successfully');
    } catch (error) {
        console.error('Delete placement error:', error);
        return errorResponse(res, error.message, 500);
    }
};

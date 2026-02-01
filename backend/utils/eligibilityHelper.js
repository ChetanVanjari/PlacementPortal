const { Op } = require('sequelize');

/**
 * Eligibility Helper
 * Checks if a student is eligible for a job based on criteria
 */

/**
 * Check if student meets job eligibility criteria
 * @param {Object} student - Student record
 * @param {Object} job - Job record with eligibility_criteria
 * @returns {Object} { eligible: Boolean, reasons: Array }
 */
exports.checkEligibility = (student, job) => {
    const reasons = [];
    let eligible = true;

    // Get eligibility criteria from job
    const criteria = job.eligibility_criteria || {};

    // Check minimum CGPA
    if (criteria.min_cgpa && student.cgpa) {
        if (student.cgpa < criteria.min_cgpa) {
            eligible = false;
            reasons.push(`Minimum CGPA required: ${criteria.min_cgpa} (Your CGPA: ${student.cgpa})`);
        }
    }

    // Check allowed departments
    if (criteria.allowed_departments && criteria.allowed_departments.length > 0) {
        if (!criteria.allowed_departments.includes(student.department)) {
            eligible = false;
            reasons.push(`Department not eligible. Allowed: ${criteria.allowed_departments.join(', ')}`);
        }
    }

    // Check graduation year
    if (criteria.graduation_year && criteria.graduation_year.length > 0) {
        if (!criteria.graduation_year.includes(student.graduation_year)) {
            eligible = false;
            reasons.push(`Graduation year not eligible. Allowed: ${criteria.graduation_year.join(', ')}`);
        }
    }

    // Check if student profile is approved
    if (!student.is_approved) {
        eligible = false;
        reasons.push('Your profile must be approved by admin before applying');
    }

    return { eligible, reasons };
};

/**
 * Build Sequelize filter for job search
 * @param {Object} filters - Search filters
 * @returns {Object} Sequelize where clause
 */
exports.buildJobFilters = (filters) => {
    const where = {
        status: 'approved' // Only show approved jobs
    };

    // Search by title or company name
    if (filters.search) {
        where[Op.or] = [
            { title: { [Op.iLike]: `%${filters.search}%` } },
            { location: { [Op.iLike]: `%${filters.search}%` } }
        ];
    }

    // Filter by job type
    if (filters.job_type) {
        where.job_type = filters.job_type;
    }

    // Filter by location
    if (filters.location) {
        where.location = { [Op.iLike]: `%${filters.location}%` };
    }

    // Filter by minimum package
    if (filters.min_package) {
        where.package = { [Op.gte]: parseFloat(filters.min_package) };
    }

    // Only show jobs with deadline in future or no deadline
    const today = new Date();
    where[Op.or] = [
        { application_deadline: { [Op.gte]: today } },
        { application_deadline: null }
    ];

    return where;
};

const db = require('../models');
const { successResponse, errorResponse } = require('../utils/responseHandler');

const { Placement, Student } = db;

/**
 * Public Controller
 * Handles public-facing endpoints (no authentication required)
 */

/**
 * Get placement gallery (public)
 * @route GET /api/public/placement-gallery
 * @access Public
 */
exports.getPlacementGallery = async (req, res) => {
    try {
        const { year, limit, featured } = req.query;

        const where = {};
        if (year) {
            where.placement_year = parseInt(year);
        }
        if (featured === 'true') {
            where.is_featured = true;
        }

        const options = {
            where,
            attributes: ['id', 'student_id', 'job_id', 'company_name', 'student_name', 'department', 'package', 'placement_year', 'student_photo_url', 'is_featured'],
            include: [{
                model: Student,
                as: 'student',
                attributes: ['full_name', 'department']
            }],
            order: [['placement_year', 'DESC'], ['package', 'DESC']]
        };

        if (limit) {
            options.limit = parseInt(limit);
        }

        const placements = await Placement.findAll(options);

        return successResponse(res, placements, 'Placement gallery retrieved successfully');
    } catch (error) {
        console.error('Get placement gallery error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get placements by year (public)
 * @route GET /api/public/placements/:year
 * @access Public
 */
exports.getPlacementsByYear = async (req, res) => {
    try {
        const year = parseInt(req.params.year);

        const placements = await Placement.findAll({
            where: { placement_year: year },
            attributes: ['id', 'student_id', 'job_id', 'company_name', 'student_name', 'department', 'package', 'placement_year', 'student_photo_url', 'is_featured'],
            include: [{
                model: Student,
                as: 'student',
                attributes: ['full_name', 'department', 'graduation_year']
            }],
            order: [['package', 'DESC']]
        });

        return successResponse(res, placements, `Placements for year ${year} retrieved successfully`);
    } catch (error) {
        console.error('Get placements by year error:', error);
        return errorResponse(res, error.message, 500);
    }
};

/**
 * Get available placement years (public)
 * @route GET /api/public/placement-years
 * @access Public
 */
exports.getPlacementYears = async (req, res) => {
    try {
        const years = await Placement.findAll({
            attributes: [[db.sequelize.fn('DISTINCT', db.sequelize.col('placement_year')), 'year']],
            order: [[db.sequelize.col('year'), 'DESC']],
            raw: true
        });

        const yearList = years.map(y => y.year);

        return successResponse(res, yearList, 'Placement years retrieved successfully');
    } catch (error) {
        console.error('Get placement years error:', error);
        return errorResponse(res, error.message, 500);
    }
};

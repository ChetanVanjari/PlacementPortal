const { DataTypes } = require('sequelize');

/**
 * Placement Model
 * Stores successful placement records for gallery display
 */
module.exports = (sequelize) => {
    const Placement = sequelize.define('Placement', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        student_id: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: 'students',
                key: 'id'
            }
        },
        job_id: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: 'jobs',
                key: 'id'
            },
            comment: 'Reference to job (optional for manual entries)'
        },
        company_name: {
            type: DataTypes.STRING(200),
            allowNull: false,
            comment: 'Company where student was placed'
        },
        student_name: {
            type: DataTypes.STRING(100),
            allowNull: true,
            comment: 'Manually entered student name (optional/fallback)'
        },
        department: {
            type: DataTypes.STRING(100),
            allowNull: true,
            comment: 'Manually entered department (optional/fallback)'
        },
        package: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
            comment: 'Placement package amount'
        },
        placement_year: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 2000,
                max: 2100
            },
            comment: 'Year of placement'
        },
        student_photo_url: {
            type: DataTypes.STRING(500),
            allowNull: true,
            comment: 'Path to student photo for placement gallery'
        },
        is_featured: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            comment: 'Featured placement for homepage display'
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    }, {
        tableName: 'placements',
        underscored: true,
        timestamps: false,
        createdAt: 'created_at'
    });

    Placement.associate = (models) => {
        Placement.belongsTo(models.Student, {
            foreignKey: 'student_id',
            as: 'student'
        });
        Placement.belongsTo(models.Job, {
            foreignKey: 'job_id',
            as: 'job'
        });
    };

    return Placement;
};

const { DataTypes } = require('sequelize');

/**
 * Job Model
 * Stores job postings created by recruiters
 */
module.exports = (sequelize) => {
    const Job = sequelize.define('Job', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        recruiter_id: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'recruiters',
                key: 'id'
            }
        },
        title: {
            type: DataTypes.STRING(200),
            allowNull: false,
            validate: {
                len: {
                    args: [5, 200],
                    msg: 'Job title must be between 5 and 200 characters'
                }
            }
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: false,
            comment: 'Detailed job description'
        },
        job_type: {
            type: DataTypes.ENUM('full-time', 'internship'),
            allowNull: false,
            defaultValue: 'full-time'
        },
        location: {
            type: DataTypes.STRING(200),
            allowNull: false
        },
        package: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true,
            comment: 'Salary package (annual)'
        },
        ctc: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true,
            comment: 'Cost to Company (annual)'
        },
        eligibility_criteria: {
            type: DataTypes.JSON,
            allowNull: true,
            defaultValue: {},
            comment: 'JSON object with min_cgpa, allowed_departments, graduation_year'
        },
        required_skills: {
            type: DataTypes.JSON,
            allowNull: true,
            defaultValue: [],
            comment: 'Array of required skills'
        },
        application_deadline: {
            type: DataTypes.DATE,
            allowNull: true
        },
        status: {
            type: DataTypes.ENUM('pending', 'approved', 'rejected', 'closed'),
            allowNull: false,
            defaultValue: 'pending',
            comment: 'Job approval and status'
        },
        created_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        updated_at: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    }, {
        tableName: 'jobs',
        underscored: true,
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    Job.associate = (models) => {
        Job.belongsTo(models.Recruiter, {
            foreignKey: 'recruiter_id',
            as: 'recruiter'
        });
        Job.hasMany(models.Application, {
            foreignKey: 'job_id',
            as: 'applications',
            onDelete: 'CASCADE'
        });
    };

    return Job;
};

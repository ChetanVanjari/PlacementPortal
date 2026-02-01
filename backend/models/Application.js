const { DataTypes } = require('sequelize');

/**
 * Application Model
 * Tracks student applications to jobs
 */
module.exports = (sequelize) => {
    const Application = sequelize.define('Application', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        job_id: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'jobs',
                key: 'id'
            }
        },
        student_id: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'students',
                key: 'id'
            }
        },
        status: {
            type: DataTypes.ENUM('applied', 'shortlisted', 'rejected', 'selected'),
            allowNull: false,
            defaultValue: 'applied',
            comment: 'Application status in recruitment pipeline'
        },
        applied_at: {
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
        tableName: 'applications',
        underscored: true,
        timestamps: true,
        createdAt: 'applied_at',
        updatedAt: 'updated_at',
        indexes: [
            {
                unique: true,
                fields: ['job_id', 'student_id'],
                name: 'unique_job_student_application'
            }
        ]
    });

    Application.associate = (models) => {
        Application.belongsTo(models.Job, {
            foreignKey: 'job_id',
            as: 'job'
        });
        Application.belongsTo(models.Student, {
            foreignKey: 'student_id',
            as: 'student'
        });
        Application.hasMany(models.Interview, {
            foreignKey: 'application_id',
            as: 'interviews',
            onDelete: 'CASCADE'
        });
    };

    return Application;
};

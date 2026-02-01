const { DataTypes } = require('sequelize');

/**
 * Interview Model
 * Manages interview schedules for applications
 */
module.exports = (sequelize) => {
    const Interview = sequelize.define('Interview', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        application_id: {
            type: DataTypes.UUID,
            allowNull: false,
            references: {
                model: 'applications',
                key: 'id'
            }
        },
        interview_date: {
            type: DataTypes.DATEONLY,
            allowNull: false,
            comment: 'Date of the interview (YYYY-MM-DD)'
        },
        interview_time: {
            type: DataTypes.TIME,
            allowNull: false,
            comment: 'Time of the interview (HH:MM:SS)'
        },
        interview_mode: {
            type: DataTypes.ENUM('online', 'offline'),
            allowNull: false,
            defaultValue: 'online'
        },
        interview_link: {
            type: DataTypes.STRING(500),
            allowNull: true,
            comment: 'Link for online interviews (e.g., Zoom, Google Meet)'
        },
        location: {
            type: DataTypes.STRING(500),
            allowNull: true,
            comment: 'Location for offline interviews'
        },
        status: {
            type: DataTypes.ENUM('scheduled', 'completed', 'cancelled'),
            allowNull: false,
            defaultValue: 'scheduled'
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
        tableName: 'interviews',
        underscored: true,
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    Interview.associate = (models) => {
        Interview.belongsTo(models.Application, {
            foreignKey: 'application_id',
            as: 'application'
        });
    };

    return Interview;
};

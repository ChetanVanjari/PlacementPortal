const { DataTypes } = require('sequelize');

/**
 * User Model
 * Base model for authentication - links to Student, Recruiter, or Admin
 */
module.exports = (sequelize) => {
    const User = sequelize.define('User', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
            comment: 'Unique user identifier'
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: {
                msg: 'Email address already in use'
            },
            validate: {
                isEmail: {
                    msg: 'Must be a valid email address'
                }
            },
            comment: 'User email for login'
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            comment: 'Hashed password'
        },
        role: {
            type: DataTypes.ENUM('student', 'recruiter', 'admin'),
            allowNull: false,
            comment: 'User role in the system'
        },
        is_verified: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            comment: 'Email verification status'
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
        tableName: 'users',
        underscored: true,
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    User.associate = (models) => {
        User.hasOne(models.Student, {
            foreignKey: 'user_id',
            as: 'studentProfile',
            onDelete: 'CASCADE'
        });
        User.hasOne(models.Recruiter, {
            foreignKey: 'user_id',
            as: 'recruiterProfile',
            onDelete: 'CASCADE'
        });
    };

    return User;
};

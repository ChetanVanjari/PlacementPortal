const { DataTypes } = require('sequelize');

/**
 * Student Model
 * Stores student profile information
 */
module.exports = (sequelize) => {
    const Student = sequelize.define('Student', {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        user_id: {
            type: DataTypes.UUID,
            allowNull: false,
            unique: true,
            references: {
                model: 'users',
                key: 'id'
            },
            comment: 'Foreign key to users table'
        },
        full_name: {
            type: DataTypes.STRING(100),
            allowNull: false,
            validate: {
                len: {
                    args: [2, 100],
                    msg: 'Full name must be between 2 and 100 characters'
                }
            }
        },
        enrollment_number: {
            type: DataTypes.STRING(50),
            allowNull: false,
            unique: {
                msg: 'Enrollment number already exists'
            }
        },
        department: {
            type: DataTypes.STRING(100),
            allowNull: false,
            comment: 'Student department (e.g., Computer Science, Mechanical)'
        },
        graduation_year: {
            type: DataTypes.INTEGER,
            allowNull: false,
            validate: {
                min: 2000,
                max: 2100
            }
        },
        cgpa: {
            type: DataTypes.DECIMAL(3, 2),
            allowNull: true,
            validate: {
                min: 0.0,
                max: 10.0
            },
            comment: 'CGPA out of 10'
        },
        phone: {
            type: DataTypes.STRING(15),
            allowNull: true,
            validate: {
                is: {
                    args: /^[0-9+\-\s()]+$/,
                    msg: 'Invalid phone number format'
                }
            }
        },
        resume_url: {
            type: DataTypes.STRING(500),
            allowNull: true,
            comment: 'Path to uploaded resume file'
        },
        photo_url: {
            type: DataTypes.STRING(500),
            allowNull: true,
            comment: 'Path to uploaded photo file'
        },
        skills: {
            type: DataTypes.JSON,
            allowNull: true,
            defaultValue: [],
            comment: 'Array of skills (e.g., ["JavaScript", "Python"])'
        },
        is_approved: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            comment: 'Admin approval status'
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
        tableName: 'students',
        underscored: true,
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    Student.associate = (models) => {
        Student.belongsTo(models.User, {
            foreignKey: 'user_id',
            as: 'user'
        });
        Student.hasMany(models.Application, {
            foreignKey: 'student_id',
            as: 'applications',
            onDelete: 'CASCADE'
        });
        Student.hasMany(models.Placement, {
            foreignKey: 'student_id',
            as: 'placements',
            onDelete: 'CASCADE'
        });
    };

    return Student;
};

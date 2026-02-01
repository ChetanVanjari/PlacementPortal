const { DataTypes } = require('sequelize');

/**
 * Recruiter Model
 * Stores recruiter/company profile information
 */
module.exports = (sequelize) => {
    const Recruiter = sequelize.define('Recruiter', {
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
            }
        },
        company_name: {
            type: DataTypes.STRING(200),
            allowNull: false,
            validate: {
                len: {
                    args: [2, 200],
                    msg: 'Company name must be between 2 and 200 characters'
                }
            }
        },
        company_website: {
            type: DataTypes.STRING(500),
            allowNull: true,
            validate: {
                isUrl: {
                    msg: 'Must be a valid URL'
                }
            }
        },
        contact_person: {
            type: DataTypes.STRING(100),
            allowNull: false,
            comment: 'Name of the HR/recruiting contact person'
        },
        designation: {
            type: DataTypes.STRING(100),
            allowNull: true,
            comment: 'Designation of contact person'
        },
        phone: {
            type: DataTypes.STRING(15),
            allowNull: false,
            validate: {
                is: {
                    args: /^[0-9+\-\s()]+$/,
                    msg: 'Invalid phone number format'
                }
            }
        },
        is_verified: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
            comment: 'Admin verification status'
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
        tableName: 'recruiters',
        underscored: true,
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    Recruiter.associate = (models) => {
        Recruiter.belongsTo(models.User, {
            foreignKey: 'user_id',
            as: 'user'
        });
        Recruiter.hasMany(models.Job, {
            foreignKey: 'recruiter_id',
            as: 'jobs',
            onDelete: 'CASCADE'
        });
    };

    return Recruiter;
};

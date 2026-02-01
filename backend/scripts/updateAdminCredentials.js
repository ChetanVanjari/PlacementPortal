/**
 * Update admin credentials
 * Run: node scripts/updateAdminCredentials.js
 */

require('dotenv').config();
const { hashPassword } = require('../utils/passwordUtils');
const db = require('../models');

const { User } = db;

const updateAdmin = async () => {
    try {
        console.log('Updating admin credentials...');

        // Find admin user by role
        let admin = await User.findOne({ where: { role: 'admin' } });

        if (!admin) {
            // Create admin user if not exists
            console.log('No admin found, creating new admin user...');
            const hashedPassword = await hashPassword('admin@123');
            admin = await User.create({
                email: 'admin@gmail.com',
                password: hashedPassword,
                role: 'admin',
                is_verified: true
            });
            console.log('✅ Admin user created!');
        } else {
            // Update existing admin
            const hashedPassword = await hashPassword('admin@123');
            await admin.update({
                email: 'admin@gmail.com',
                password: hashedPassword
            });
            console.log('✅ Admin credentials updated!');
        }

        console.log('\nAdmin Login Details:');
        console.log('  Email: admin@gmail.com');
        console.log('  Password: admin@123');

        process.exit(0);
    } catch (error) {
        console.error('Error updating admin:', error);
        process.exit(1);
    }
};

updateAdmin();

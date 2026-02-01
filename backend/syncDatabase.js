const db = require('./models');

/**
 * Sync database and create all tables
 * Run this script to initialize the database schema
 */
const syncDatabase = async () => {
    try {
        console.log('🔄 Starting database synchronization...\n');

        // Sync all models with the database
        await db.sequelize.sync({ force: true, alter: false });

        console.log('✅ Database synchronized successfully!\n');
        console.log('📊 Tables created:');
        console.log('  - users');
        console.log('  - students');
        console.log('  - recruiters');
        console.log('  - jobs');
        console.log('  - applications');
        console.log('  - interviews');
        console.log('  - placements');
        console.log('  - notifications');
        console.log('\n✨ Database schema is ready!');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error syncing database:', error);
        process.exit(1);
    }
};

syncDatabase();

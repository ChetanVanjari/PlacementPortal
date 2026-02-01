const { sequelize } = require('../config/database');
const db = require('../models');
const { User, Student, Recruiter, Job, Application, Interview, Placement } = db;

const verify = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected to database');

        const userCount = await User.count();
        const studentCount = await Student.count();
        const recruiterCount = await Recruiter.count();
        const jobCount = await Job.count();
        const appCount = await Application.count();
        const interviewCount = await Interview.count();
        const placementCount = await Placement.count();

        console.log('📊 Database Statistics:');
        console.log('------------------------');
        console.log(`👤 Users:       ${userCount}`);
        console.log(`🎓 Students:    ${studentCount}`);
        console.log(`👥 Recruiters:  ${recruiterCount}`);
        console.log(`💼 Jobs:        ${jobCount}`);
        console.log(`📝 Applications: ${appCount}`);
        console.log(`📅 Interviews:   ${interviewCount}`);
        console.log(`🏆 Placements:   ${placementCount}`);
        console.log('------------------------');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error verifying data:', error);
        process.exit(1);
    }
};

verify();

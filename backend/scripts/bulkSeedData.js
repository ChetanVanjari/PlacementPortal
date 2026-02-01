/**
 * Bulk Data Seed Script
 * Populates the database with 50+ students, 15+ recruiters, 100+ jobs, etc.
 * Covers corner cases and diverse scenarios.
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const bcrypt = require('bcryptjs');
const { sequelize, User, Student, Recruiter, Job, Application, Interview, Placement } = require('../models');

const departments = ['Computer Science', 'Information Technology', 'Mechanical', 'Electronics', 'Electrical', 'Civil'];
const locations = ['Bangalore', 'Hyderabad', 'Pune', 'Noida', 'Gurgaon', 'Chennai', 'Mumbai', 'Remote'];
const companies = [
    'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix', 'Adobe', 'Oracle', 'Salesforce', 'IBM',
    'TCS', 'Infosys', 'Wipro', 'HCL Tech', 'Cognizant', 'LTI Mindtree', 'Tech Mahindra', 'Zomato', 'Swiggy', 'Ola'
];
const jobTitles = [
    'Software Engineer', 'Backend Developer', 'Frontend Developer', 'Full Stack Developer',
    'Data Scientist', 'Machine Learning Engineer', 'DevOps Engineer', 'Cloud Architect',
    'Quality Assurance Engineer', 'Business Analyst', 'Systems Engineer', 'Security Analyst'
];

const seedBulkData = async () => {
    try {
        console.log('🌱 Starting bulk data seed...\n');

        // Sync models with database (force: true drops and recreates tables)
        console.log('🔄 Recreating database schema (force: true)...');
        await sequelize.sync({ force: true });

        // Clear existing data (technically redundant with force: true, but keeping for safety)
        console.log('📦 Clearing existing data...');
        await Placement.destroy({ where: {}, truncate: true, cascade: true });
        await Interview.destroy({ where: {}, truncate: true, cascade: true });
        await Application.destroy({ where: {}, truncate: true, cascade: true });
        await Job.destroy({ where: {}, truncate: true, cascade: true });
        await Student.destroy({ where: {}, truncate: true, cascade: true });
        await Recruiter.destroy({ where: {}, truncate: true, cascade: true });
        await User.destroy({ where: {}, truncate: true, cascade: true });

        const hashedPassword = await bcrypt.hash('Test1234', 10);

        // =============== CREATE USERS & PROFILES ===============

        // Admin
        console.log('👤 Creating admin...');
        await User.create({
            email: 'admin@placement.edu',
            password: hashedPassword,
            role: 'admin',
            is_active: true
        });

        // 60 Students
        console.log('🎓 Creating students...');
        const studentUsers = [];
        for (let i = 1; i <= 60; i++) {
            const user = await User.create({
                email: `student${i}@placement.edu`,
                password: hashedPassword,
                role: 'student',
                is_active: true
            });

            await Student.create({
                user_id: user.id,
                full_name: `Student Name ${i}`,
                enrollment_number: `ENR2021${String(i).padStart(3, '0')}`,
                department: departments[i % departments.length],
                graduation_year: 2024 + (i % 2),
                cgpa: (6 + Math.random() * 4).toFixed(2),
                phone: `9${String(i).padStart(9, '0')}`,
                skills: ['JavaScript', 'HTML', 'CSS', 'React'].slice(0, 1 + (i % 4)),
                is_approved: i % 10 !== 0 // 10% unapproved
            });
            studentUsers.push(user);
        }

        // 20 Recruiters
        console.log('🏢 Creating recruiters...');
        const recruiterUsers = [];
        for (let i = 1; i <= 20; i++) {
            const user = await User.create({
                email: `recruiter${i}@${companies[i - 1].toLowerCase().replace(/\s/g, '')}.com`,
                password: hashedPassword,
                role: 'recruiter',
                is_active: true
            });

            const recruiter = await Recruiter.create({
                user_id: user.id,
                company_name: companies[i - 1],
                company_website: `https://${companies[i - 1].toLowerCase().replace(/\s/g, '')}.com`,
                contact_person: `Contact Person ${i}`,
                designation: 'HR Manager',
                phone: `8${String(i).padStart(9, '0')}`,
                is_verified: i % 10 !== 0 // 10% unverified
            });
            recruiterUsers.push(recruiter);
        }

        // =============== CREATE JOBS ===============
        console.log('💼 Creating jobs...');
        const jobs = [];
        for (let i = 1; i <= 100; i++) {
            const recruiter = recruiterUsers[i % recruiterUsers.length];
            const statusRoll = Math.random();
            const status = statusRoll < 0.7 ? 'approved' : statusRoll < 0.9 ? 'pending' : 'rejected';

            const job = await Job.create({
                recruiter_id: recruiter.id,
                title: jobTitles[i % jobTitles.length],
                description: `This is a comprehensive description for job ${i} at ${recruiter.company_name}. We looking for enthusiastic candidates.`,
                job_type: i % 3 === 0 ? 'internship' : 'full-time',
                location: locations[i % locations.length],
                package: Math.floor(400000 + Math.random() * 4000000),
                eligibility_criteria: {
                    min_cgpa: (6.5 + Math.random() * 2).toFixed(1),
                    departments: [departments[i % departments.length]],
                    graduation_year: 2024 + (i % 2)
                },
                required_skills: ['Java', 'Python', 'SQL', 'C++'].slice(0, 1 + (Math.floor(Math.random() * 4))),
                application_deadline: new Date(Date.now() + (Math.random() * 60 - 30) * 24 * 60 * 60 * 1000), // Mix of past and future
                status
            });
            jobs.push(job);
        }

        // =============== CREATE APPLICATIONS ===============
        console.log('📝 Creating applications...');
        const approvedStudents = await Student.findAll({ where: { is_approved: true } });
        const approvedJobs = await Job.findAll({ where: { status: 'approved' } });

        const applicationStatuses = ['applied', 'shortlisted', 'selected', 'rejected'];

        for (let i = 0; i < 200; i++) {
            const student = approvedStudents[Math.floor(Math.random() * approvedStudents.length)];
            const job = approvedJobs[Math.floor(Math.random() * approvedJobs.length)];

            // Avoid duplicate applications in this seed loop (real app handles it)
            try {
                await Application.create({
                    student_id: student.id,
                    job_id: job.id,
                    status: applicationStatuses[Math.floor(Math.random() * applicationStatuses.length)]
                });
            } catch (e) {
                // Ignore unique constraint errors
            }
        }

        // =============== CREATE PLACEMENTS ===============
        console.log('🏆 Creating placements...');

        // 1. Linked Placements
        const selectedApps = await Application.findAll({ where: { status: 'selected' }, include: [{ model: Job, as: 'job' }] });
        for (const app of selectedApps) {
            await Placement.create({
                student_id: app.student_id,
                job_id: app.job_id,
                company_name: app.job.company_name || 'Diverse Corp',
                package: app.job.package,
                placement_year: 2025,
                is_featured: Math.random() < 0.2
            });
        }

        // 2. Historical/External Placements (No Student ID)
        for (let i = 1; i <= 30; i++) {
            await Placement.create({
                student_id: null,
                company_name: companies[i % companies.length],
                package: Math.floor(1000000 + Math.random() * 3000000),
                placement_year: 2020 + (i % 6),
                is_featured: i % 10 === 0
            });
        }

        console.log('\n✅ Bulk data created successfully!\n');
        process.exit(0);

    } catch (error) {
        console.error('❌ Error seeding bulk data:', error);
        process.exit(1);
    }
};

seedBulkData();

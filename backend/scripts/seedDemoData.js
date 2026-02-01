/**
 * Comprehensive Demo Data Seed Script
 * Creates sample data for all modules to test the Placement Portal
 */

const bcrypt = require('bcryptjs');
const { sequelize, User, Student, Recruiter, Job, Application, Interview, Placement } = require('../models');

const seedDemoData = async () => {
    try {
        console.log('🌱 Starting demo data seed...\n');

        // Clear existing data (in order due to foreign keys)
        console.log('📦 Clearing existing data...');
        await Placement.destroy({ where: {} });
        await Interview.destroy({ where: {} });
        await Application.destroy({ where: {} });
        await Job.destroy({ where: {} });
        await Student.destroy({ where: {} });
        await Recruiter.destroy({ where: {} });
        await User.destroy({ where: {} });

        const hashedPassword = await bcrypt.hash('Test1234', 10);

        // =============== CREATE USERS ===============
        console.log('👤 Creating users...');

        // Admin
        const adminUser = await User.create({
            email: 'admin@placement.edu',
            password: hashedPassword,
            role: 'admin',
            is_active: true
        });

        // Students
        const studentUsers = await User.bulkCreate([
            { email: 'rahul.sharma@student.edu', password: hashedPassword, role: 'student', is_active: true },
            { email: 'priya.patel@student.edu', password: hashedPassword, role: 'student', is_active: true },
            { email: 'amit.kumar@student.edu', password: hashedPassword, role: 'student', is_active: true },
            { email: 'neha.singh@student.edu', password: hashedPassword, role: 'student', is_active: true },
            { email: 'vikram.reddy@student.edu', password: hashedPassword, role: 'student', is_active: true },
            { email: 'ananya.gupta@student.edu', password: hashedPassword, role: 'student', is_active: true },
        ]);

        // Recruiters
        const recruiterUsers = await User.bulkCreate([
            { email: 'hr@google.com', password: hashedPassword, role: 'recruiter', is_active: true },
            { email: 'hr@microsoft.com', password: hashedPassword, role: 'recruiter', is_active: true },
            { email: 'hr@amazon.com', password: hashedPassword, role: 'recruiter', is_active: true },
            { email: 'hr@infosys.com', password: hashedPassword, role: 'recruiter', is_active: true },
        ]);

        // =============== CREATE STUDENTS ===============
        console.log('🎓 Creating students...');

        const students = await Student.bulkCreate([
            {
                user_id: studentUsers[0].id,
                full_name: 'Rahul Sharma',
                enrollment_number: 'CS2021001',
                department: 'Computer Science',
                graduation_year: 2025,
                cgpa: 9.2,
                phone: '9876543210',
                skills: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL'],
                is_approved: true
            },
            {
                user_id: studentUsers[1].id,
                full_name: 'Priya Patel',
                enrollment_number: 'CS2021002',
                department: 'Computer Science',
                graduation_year: 2025,
                cgpa: 8.8,
                phone: '9876543211',
                skills: ['Java', 'Spring Boot', 'MySQL', 'AWS'],
                is_approved: true
            },
            {
                user_id: studentUsers[2].id,
                full_name: 'Amit Kumar',
                enrollment_number: 'EC2021001',
                department: 'Electronics',
                graduation_year: 2025,
                cgpa: 8.5,
                phone: '9876543212',
                skills: ['Embedded Systems', 'C++', 'VLSI', 'Arduino'],
                is_approved: true
            },
            {
                user_id: studentUsers[3].id,
                full_name: 'Neha Singh',
                enrollment_number: 'CS2021003',
                department: 'Computer Science',
                graduation_year: 2025,
                cgpa: 9.5,
                phone: '9876543213',
                skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Science'],
                is_approved: true
            },
            {
                user_id: studentUsers[4].id,
                full_name: 'Vikram Reddy',
                enrollment_number: 'ME2021001',
                department: 'Mechanical',
                graduation_year: 2025,
                cgpa: 7.8,
                phone: '9876543214',
                skills: ['AutoCAD', 'SolidWorks', 'MATLAB'],
                is_approved: false  // Pending approval
            },
            {
                user_id: studentUsers[5].id,
                full_name: 'Ananya Gupta',
                enrollment_number: 'CS2021004',
                department: 'Computer Science',
                graduation_year: 2025,
                cgpa: 8.9,
                phone: '9876543215',
                skills: ['React Native', 'Flutter', 'Firebase', 'iOS'],
                is_approved: true
            },
        ]);

        // =============== CREATE RECRUITERS ===============
        console.log('🏢 Creating recruiters...');

        const recruiters = await Recruiter.bulkCreate([
            {
                user_id: recruiterUsers[0].id,
                company_name: 'Google',
                company_website: 'https://google.com',
                contact_person: 'Sundar Pichai',
                designation: 'HR Manager',
                phone: '1234567890',
                is_verified: true
            },
            {
                user_id: recruiterUsers[1].id,
                company_name: 'Microsoft',
                company_website: 'https://microsoft.com',
                contact_person: 'Satya Nadella',
                designation: 'Talent Acquisition Lead',
                phone: '1234567891',
                is_verified: true
            },
            {
                user_id: recruiterUsers[2].id,
                company_name: 'Amazon',
                company_website: 'https://amazon.com',
                contact_person: 'Andy Jassy',
                designation: 'Campus Recruiter',
                phone: '1234567892',
                is_verified: true
            },
            {
                user_id: recruiterUsers[3].id,
                company_name: 'Infosys',
                company_website: 'https://infosys.com',
                contact_person: 'Salil Parekh',
                designation: 'HR Head',
                phone: '1234567893',
                is_verified: false  // Pending verification
            },
        ]);

        // =============== CREATE JOBS ===============
        console.log('💼 Creating jobs...');

        const jobs = await Job.bulkCreate([
            {
                recruiter_id: recruiters[0].id,
                title: 'Software Development Engineer',
                description: 'Join Google as an SDE to work on cloud infrastructure, search algorithms, and innovative products that impact billions of users. You will collaborate with world-class engineers on challenging problems.',
                job_type: 'full-time',
                location: 'Bangalore',
                package: 2500000,  // 25 LPA
                eligibility_criteria: { min_cgpa: 8.0, departments: ['Computer Science', 'Electronics'], graduation_year: 2025 },
                required_skills: ['JavaScript', 'Python', 'Data Structures', 'Algorithms'],
                application_deadline: new Date('2025-03-15'),
                status: 'approved'
            },
            {
                recruiter_id: recruiters[0].id,
                title: 'Data Scientist',
                description: 'Work on cutting-edge ML/AI projects at Google. Apply machine learning to solve complex problems in search, ads, and cloud products. Strong analytical and coding skills required.',
                job_type: 'full-time',
                location: 'Hyderabad',
                package: 2800000,  // 28 LPA
                eligibility_criteria: { min_cgpa: 8.5, departments: ['Computer Science'], graduation_year: 2025 },
                required_skills: ['Python', 'Machine Learning', 'TensorFlow', 'Statistics'],
                application_deadline: new Date('2025-03-20'),
                status: 'approved'
            },
            {
                recruiter_id: recruiters[1].id,
                title: 'Cloud Solutions Architect',
                description: 'Design and implement Azure cloud solutions for enterprise clients. Work with latest cloud technologies and help businesses transform digitally.',
                job_type: 'full-time',
                location: 'Pune',
                package: 2200000,  // 22 LPA
                eligibility_criteria: { min_cgpa: 7.5, departments: ['Computer Science', 'Electronics'], graduation_year: 2025 },
                required_skills: ['Azure', 'AWS', 'Docker', 'Kubernetes'],
                application_deadline: new Date('2025-03-25'),
                status: 'approved'
            },
            {
                recruiter_id: recruiters[1].id,
                title: 'Summer Internship - SWE',
                description: 'Join Microsoft for a 3-month summer internship. Work on real projects and get mentorship from senior engineers. Opportunity to convert to full-time.',
                job_type: 'internship',
                location: 'Noida',
                package: 150000,  // 1.5 LPA (monthly stipend)
                eligibility_criteria: { min_cgpa: 7.0, departments: ['Computer Science', 'Electronics', 'IT'], graduation_year: 2026 },
                required_skills: ['C++', 'Data Structures', 'Problem Solving'],
                application_deadline: new Date('2025-02-28'),
                status: 'approved'
            },
            {
                recruiter_id: recruiters[2].id,
                title: 'SDE-1 (AWS)',
                description: 'Build and maintain AWS services used by millions of customers. Work on distributed systems at massive scale.',
                job_type: 'full-time',
                location: 'Chennai',
                package: 2400000,  // 24 LPA
                eligibility_criteria: { min_cgpa: 8.0, departments: ['Computer Science'], graduation_year: 2025 },
                required_skills: ['Java', 'Distributed Systems', 'AWS', 'SQL'],
                application_deadline: new Date('2025-03-30'),
                status: 'approved'
            },
            {
                recruiter_id: recruiters[3].id,
                title: 'Systems Engineer',
                description: 'Join Infosys as a Systems Engineer. Get trained on latest technologies and work on global client projects.',
                job_type: 'full-time',
                location: 'Mysore',
                package: 800000,  // 8 LPA
                eligibility_criteria: { min_cgpa: 6.0, departments: ['Computer Science', 'Electronics', 'Mechanical', 'IT'], graduation_year: 2025 },
                required_skills: ['Java', 'SQL', 'Problem Solving'],
                application_deadline: new Date('2025-04-15'),
                status: 'pending'  // Pending approval
            },
        ]);

        // =============== CREATE APPLICATIONS ===============
        console.log('📝 Creating applications...');

        const applications = await Application.bulkCreate([
            // Rahul's applications
            { student_id: students[0].id, job_id: jobs[0].id, status: 'shortlisted' },
            { student_id: students[0].id, job_id: jobs[4].id, status: 'applied' },

            // Priya's applications
            { student_id: students[1].id, job_id: jobs[0].id, status: 'applied' },
            { student_id: students[1].id, job_id: jobs[2].id, status: 'selected' },

            // Neha's applications
            { student_id: students[3].id, job_id: jobs[1].id, status: 'shortlisted' },
            { student_id: students[3].id, job_id: jobs[0].id, status: 'applied' },

            // Ananya's applications
            { student_id: students[5].id, job_id: jobs[0].id, status: 'rejected' },
            { student_id: students[5].id, job_id: jobs[2].id, status: 'applied' },
        ]);

        // =============== CREATE INTERVIEWS ===============
        console.log('📅 Creating interviews...');

        await Interview.bulkCreate([
            {
                application_id: applications[0].id,  // Rahul - Google SDE
                interview_date: new Date('2025-02-10'),
                interview_time: '10:00',
                interview_mode: 'online',
                interview_link: 'https://meet.google.com/abc-defg-hij',
                status: 'scheduled'
            },
            {
                application_id: applications[4].id,  // Neha - Google DS
                interview_date: new Date('2025-02-12'),
                interview_time: '14:00',
                interview_mode: 'online',
                interview_link: 'https://meet.google.com/klm-nopq-rst',
                status: 'scheduled'
            },
        ]);

        // =============== CREATE PLACEMENTS ===============
        console.log('🏆 Creating placements...');

        await Placement.bulkCreate([
            {
                student_id: students[1].id,  // Priya - Microsoft
                company_name: 'Microsoft',
                package: 2200000,
                placement_year: 2025,
                is_featured: true
            },
            // Historical placements for gallery
            {
                student_id: students[0].id,
                company_name: 'Google',
                package: 2500000,
                placement_year: 2024,
                is_featured: true
            },
            {
                student_id: students[3].id,
                company_name: 'Amazon',
                package: 2400000,
                placement_year: 2024,
                is_featured: true
            },
        ]);

        console.log('\n✅ Demo data created successfully!\n');
        console.log('═══════════════════════════════════════════════════════');
        console.log('  📊 DEMO DATA SUMMARY');
        console.log('═══════════════════════════════════════════════════════');
        console.log('  👤 Users: 11 (1 admin, 6 students, 4 recruiters)');
        console.log('  🎓 Students: 6 (5 approved, 1 pending)');
        console.log('  🏢 Recruiters: 4 (3 verified, 1 pending)');
        console.log('  💼 Jobs: 6 (5 approved, 1 pending)');
        console.log('  📝 Applications: 8 (various statuses)');
        console.log('  📅 Interviews: 2 scheduled');
        console.log('  🏆 Placements: 3 (all featured)');
        console.log('═══════════════════════════════════════════════════════');
        console.log('\n  🔑 LOGIN CREDENTIALS (password: Test1234):');
        console.log('  ─────────────────────────────────────────');
        console.log('  Admin:     admin@placement.edu');
        console.log('  Student:   rahul.sharma@student.edu');
        console.log('  Student:   priya.patel@student.edu (placed)');
        console.log('  Student:   neha.singh@student.edu (shortlisted)');
        console.log('  Student:   vikram.reddy@student.edu (pending approval)');
        console.log('  Recruiter: hr@google.com');
        console.log('  Recruiter: hr@microsoft.com');
        console.log('  Recruiter: hr@infosys.com (pending verification)');
        console.log('═══════════════════════════════════════════════════════\n');

    } catch (error) {
        console.error('❌ Error seeding demo data:', error);
        throw error;
    }
};

// Run if executed directly
if (require.main === module) {
    sequelize.authenticate()
        .then(() => seedDemoData())
        .then(() => process.exit(0))
        .catch((error) => {
            console.error(error);
            process.exit(1);
        });
}

module.exports = seedDemoData;

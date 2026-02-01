const { sequelize } = require('../config/database');
const { hashPassword } = require('../utils/passwordUtils');
const db = require('../models');
const { User, Student, Recruiter, Job, Application, Interview, Placement } = db;

const FIRST_NAMES = [
    'Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayan', 'Krishna', 'Ishaan',
    'Diya', 'Saanvi', 'Ananya', 'Aadhya', 'Pari', 'Saanvi', 'Myra', 'Anvi', 'Aarohi', 'Kiara'
];
const LAST_NAMES = [
    'Sharma', 'Verma', 'Gupta', 'Malhotra', 'Bhatia', 'Saxena', 'Mehta', 'Chopra', 'Singh', 'Kumar',
    'Patel', 'Yadav', 'Reddy', 'Nair', 'Kapoor', 'Khan', 'Joshi', 'Desai', 'Jain', 'Agarwal'
];
const DEPARTMENTS = ['Computer Science', 'Information Technology', 'Electronics & Communication', 'Mechanical Engineering', 'Civil Engineering'];
const SKILLS_POOL = ['JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'SQL', 'MongoDB', 'AWS', 'Docker', 'Machine Learning', 'Data Analysis'];
const COMPANIES = [
    'TechCorp Solutions', 'Global Systems Inc', 'Innovate Tech', 'Future Soft', 'Cloud Nine Systems',
    'Data Driven Co', 'Web Wizards', 'Mobile Masters', 'AI Frontiers', 'Cyber Secure Ltd'
];
const JOB_TITLES = [
    'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
    'Data Analyst', 'Product Trainee', 'DevOps Engineer', 'QA Engineer'
];
const LOCATIONS = ['Bangalore', 'Hyderabad', 'Pune', 'Mumbai', 'Delhi', 'Remote'];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomSubarray = (arr, size) => {
    let shuffled = arr.slice(0);
    let i = arr.length;
    let min = i - size;
    let temp, index;
    while (i-- > min) {
        index = Math.floor((i + 1) * Math.random());
        temp = shuffled[index];
        shuffled[index] = shuffled[i];
        shuffled[i] = temp;
    }
    return shuffled.slice(min);
};

const generateData = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Connected to database');

        // Force sync (wipe data) - WARNING: THIS DELETES ALL DATA
        await sequelize.sync({ force: true });
        console.log('🗑️  Database cleared and synced');

        const hashedPassword = await hashPassword('password123');

        // 1. Create Admin
        await User.create({
            email: 'admin@placemen.com',
            password: hashedPassword,
            role: 'admin',
            is_verified: true
        });
        console.log('👤 Admin created');

        // 2. Create Recruiters (10)
        console.log('👥 Creating recruiters...');
        const recruiters = [];
        for (let i = 0; i < 10; i++) {
            const company = COMPANIES[i];
            const name = `${getRandom(FIRST_NAMES)} ${getRandom(LAST_NAMES)}`;

            const user = await User.create({
                email: `recruiter${i + 1}@${company.toLowerCase().replace(/\s/g, '')}.com`,
                password: hashedPassword,
                role: 'recruiter',
                is_verified: true
            });

            const recruiter = await Recruiter.create({
                user_id: user.id,
                company_name: company,
                company_website: `https://${company.toLowerCase().replace(/\s/g, '')}.com`,
                contact_person: name,
                designation: 'HR Manager',
                phone: `98765${getRandomInt(10000, 99999)}`,
                is_verified: true
            });
            recruiters.push(recruiter);
        }

        // 3. Create Students (50)
        console.log('🎓 Creating students...');
        const students = [];
        for (let i = 0; i < 50; i++) {
            const name = `${getRandom(FIRST_NAMES)} ${getRandom(LAST_NAMES)}`;

            const user = await User.create({
                email: `student${i + 1}@college.edu`,
                password: hashedPassword,
                role: 'student',
                is_verified: true
            });

            const student = await Student.create({
                user_id: user.id,
                full_name: name,
                enrollment_number: `EN${2024000 + i}`,
                department: getRandom(DEPARTMENTS),
                graduation_year: 2025,
                cgpa: (getRandomInt(60, 95) / 10).toFixed(2),
                phone: `99887${getRandomInt(10000, 99999)}`,
                skills: getRandomSubarray(SKILLS_POOL, getRandomInt(3, 6)),
                is_approved: true
            });
            students.push(student);
        }

        // 4. Create Jobs (Recruiters * 2-4 jobs each)
        console.log('💼 Creating jobs...');
        const jobs = [];
        for (const recruiter of recruiters) {
            const numJobs = getRandomInt(2, 4);
            for (let j = 0; j < numJobs; j++) {
                const title = getRandom(JOB_TITLES);
                const job = await Job.create({
                    recruiter_id: recruiter.id,
                    title: title,
                    description: `We are looking for a talented ${title} to join our team. You should have strong problem-solving skills and mentorship abilities.`,
                    job_type: getRandomInt(0, 1) ? 'full-time' : 'internship',
                    location: getRandom(LOCATIONS),
                    package: getRandomInt(5, 20) * 100000, // 5-20 LPA
                    ctc: getRandomInt(6, 22) * 100000,
                    eligibility_criteria: {
                        min_cgpa: 7.0,
                        allowed_departments: DEPARTMENTS
                    },
                    required_skills: getRandomSubarray(SKILLS_POOL, 3),
                    application_deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
                    status: 'approved'
                });
                jobs.push(job);
            }
        }

        // 5. Create Applications & Interviews & Placements
        console.log('📝 Creating applications, interviews & placements...');
        for (const student of students) {
            // Each student applies to 3-6 jobs
            const appliedJobs = getRandomSubarray(jobs, getRandomInt(3, 6));

            for (const job of appliedJobs) {
                // Randomize status flow
                const rand = Math.random();
                let status = 'applied';

                if (rand > 0.3) status = 'shortlisted';
                if (rand > 0.6) status = 'selected';
                if (rand > 0.8) status = 'rejected';

                const application = await Application.create({
                    job_id: job.id,
                    student_id: student.id,
                    status: status
                });

                // If shortlisted or selected, maybe schedule/have interview
                if (status === 'shortlisted' || status === 'selected') {
                    await Interview.create({
                        application_id: application.id,
                        interview_date: new Date(Date.now() + getRandomInt(2, 10) * 24 * 60 * 60 * 1000),
                        interview_time: '10:00:00',
                        interview_mode: 'online',
                        interview_link: 'https://meet.google.com/abc-defg-hij',
                        status: status === 'selected' ? 'completed' : 'scheduled'
                    });
                }

                // If selected, create Placement record
                if (status === 'selected') {
                    await Placement.create({
                        student_id: student.id,
                        job_id: job.id,
                        company_name: (await job.getRecruiter()).company_name,
                        package: job.package,
                        placement_year: 2025,
                        is_featured: Math.random() > 0.8
                    });
                }
            }
        }

        console.log('✅ Dummy data generation completed successfully!');
        process.exit(0);

    } catch (error) {
        console.error('❌ Error generating data:', error);
        process.exit(1);
    }
};

generateData();

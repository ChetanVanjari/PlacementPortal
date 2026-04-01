/**
 * Fresh Seed Script — Comprehensive data for every feature in the portal
 *
 * Credentials:
 *   Admin:     admin@gmail.com    / admin@123
 *   Student:   student1@placement.edu / Test1234
 *   Recruiter: recruiter1@google.com / Test1234
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const { sequelize } = require('../config/database');
const db = require('../models');
const { User, Student, Recruiter, Job, Application, Interview, Placement, Notification } = db;
const { hashPassword } = require('../utils/passwordUtils');

// ─── Helpers ────────────────────────────────────────
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const futureDate = (days) => new Date(Date.now() + days * 86400000);
const pastDate = (days) => new Date(Date.now() - days * 86400000);

// ─── Reference data ─────────────────────────────────
const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
];
const SKILLS = [
  'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js',
  'SQL', 'MongoDB', 'AWS', 'Docker', 'TypeScript', 'Machine Learning',
];
const LOCATIONS = ['Bangalore', 'Hyderabad', 'Pune', 'Mumbai', 'Delhi NCR', 'Chennai', 'Remote'];
const COMPANIES = [
  { name: 'Google India', website: 'https://google.com' },
  { name: 'Microsoft', website: 'https://microsoft.com' },
  { name: 'Amazon', website: 'https://amazon.in' },
  { name: 'Infosys', website: 'https://infosys.com' },
  { name: 'TCS', website: 'https://tcs.com' },
  { name: 'Wipro', website: 'https://wipro.com' },
  { name: 'Flipkart', website: 'https://flipkart.com' },
  { name: 'Razorpay', website: 'https://razorpay.com' },
];
const JOB_TITLES = [
  'Software Engineer', 'Frontend Developer', 'Backend Developer',
  'Full Stack Developer', 'Data Analyst', 'DevOps Engineer',
  'Machine Learning Engineer', 'QA Engineer', 'Product Trainee',
  'Cloud Engineer',
];
const FIRST_NAMES = [
  'Aarav', 'Vivaan', 'Aditya', 'Arjun', 'Sai', 'Reyansh',
  'Diya', 'Saanvi', 'Ananya', 'Aadhya', 'Pari', 'Myra',
  'Rohan', 'Neha', 'Vikram', 'Priya', 'Amit', 'Kavya',
  'Rahul', 'Pooja',
];
const LAST_NAMES = [
  'Sharma', 'Verma', 'Gupta', 'Malhotra', 'Bhatia', 'Saxena',
  'Mehta', 'Chopra', 'Singh', 'Kumar', 'Patel', 'Yadav',
  'Reddy', 'Nair', 'Kapoor', 'Khan', 'Joshi', 'Desai',
  'Jain', 'Agarwal',
];

const randomSkills = (n) => {
  const shuffled = [...SKILLS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
};

// ═══════════════════════════════════════════════════════
//  MAIN SEED FUNCTION
// ═══════════════════════════════════════════════════════
async function seed() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Drop & recreate all tables
    console.log('🗑️  Dropping all tables...');
    await sequelize.sync({ force: true });
    console.log('✅ Tables recreated\n');

    // ──────────────── PASSWORDS ────────────────
    const adminPass = await hashPassword('admin@123');
    const studentPass = await hashPassword('Test1234');
    const recruiterPass = await hashPassword('Test1234');
    const genericPass = await hashPassword('Test@12345');

    // ═══════════════════════════════════════════
    // 1. ADMIN USER
    // ═══════════════════════════════════════════
    console.log('👤 Creating admin...');
    await User.create({
      email: 'admin@gmail.com',
      password: adminPass,
      role: 'admin',
      is_verified: true,
    });

    // ═══════════════════════════════════════════
    // 2. PRIMARY STUDENT (demo account)
    // ═══════════════════════════════════════════
    console.log('🎓 Creating primary student (student1@placement.edu)...');
    const primaryStudentUser = await User.create({
      email: 'student1@placement.edu',
      password: studentPass,
      role: 'student',
      is_verified: true,
    });
    const primaryStudent = await Student.create({
      user_id: primaryStudentUser.id,
      full_name: 'Chetan Vanjari',
      enrollment_number: 'EN2024001',
      department: 'Computer Science',
      graduation_year: 2025,
      cgpa: 8.75,
      phone: '9876543210',
      skills: ['JavaScript', 'React', 'Node.js', 'Python', 'SQL'],
      is_approved: true,
    });

    // ═══════════════════════════════════════════
    // 3. PRIMARY RECRUITER (demo account)
    // ═══════════════════════════════════════════
    console.log('🏢 Creating primary recruiter (recruiter1@google.com)...');
    const primaryRecruiterUser = await User.create({
      email: 'recruiter1@google.com',
      password: recruiterPass,
      role: 'recruiter',
      is_verified: true,
    });
    const primaryRecruiter = await Recruiter.create({
      user_id: primaryRecruiterUser.id,
      company_name: 'TechVista Solutions',
      company_website: 'https://techvista.com',
      contact_person: 'Recruiter Admin',
      designation: 'HR Manager',
      phone: '9988776655',
      is_verified: true,
    });

    // ═══════════════════════════════════════════
    // 4. ADDITIONAL STUDENTS (mix of approved + pending)
    // ═══════════════════════════════════════════
    console.log('🎓 Creating 20 additional students...');
    const allStudents = [primaryStudent];

    for (let i = 1; i <= 20; i++) {
      const firstName = pick(FIRST_NAMES);
      const lastName = pick(LAST_NAMES);
      const user = await User.create({
        email: `student${i}@college.edu`,
        password: genericPass,
        role: 'student',
        is_verified: true,
      });
      const student = await Student.create({
        user_id: user.id,
        full_name: `${firstName} ${lastName}`,
        enrollment_number: `EN2024${String(i + 1).padStart(3, '0')}`,
        department: DEPARTMENTS[i % DEPARTMENTS.length],
        graduation_year: i <= 15 ? 2025 : 2026,
        cgpa: parseFloat((6.0 + Math.random() * 4).toFixed(2)),
        phone: `98${randInt(10000000, 99999999)}`,
        skills: randomSkills(randInt(3, 6)),
        is_approved: i <= 16,   // students 17-20 are PENDING (for admin approval testing)
      });
      allStudents.push(student);
    }
    console.log('   ✓ 16 approved, 4 pending approval');

    // ═══════════════════════════════════════════
    // 5. ADDITIONAL RECRUITERS (mix of verified + unverified)
    // ═══════════════════════════════════════════
    console.log('🏢 Creating 8 additional recruiters...');
    const allRecruiters = [primaryRecruiter];

    for (let i = 0; i < 8; i++) {
      const company = COMPANIES[i];
      const user = await User.create({
        email: `hr@${company.name.toLowerCase().replace(/\s/g, '')}.com`,
        password: genericPass,
        role: 'recruiter',
        is_verified: true,
      });
      const recruiter = await Recruiter.create({
        user_id: user.id,
        company_name: company.name,
        company_website: company.website,
        contact_person: `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`,
        designation: pick(['HR Manager', 'Talent Acquisition Lead', 'Recruitment Head']),
        phone: `88${randInt(10000000, 99999999)}`,
        is_verified: i < 6,  // last 2 are UNVERIFIED (for admin verification testing)
      });
      allRecruiters.push(recruiter);
    }
    console.log('   ✓ 7 verified (incl primary), 2 pending verification');

    // ═══════════════════════════════════════════
    // 6. JOBS — covering all statuses
    // ═══════════════════════════════════════════
    console.log('💼 Creating jobs...');
    const allJobs = [];

    // --- Jobs posted by PRIMARY recruiter (3 approved, 2 pending, 1 rejected)
    const primaryJobConfigs = [
      { title: 'Full Stack Developer', status: 'approved', type: 'full-time', pkg: 1200000, loc: 'Bangalore' },
      { title: 'Frontend Intern', status: 'approved', type: 'internship', pkg: 400000, loc: 'Remote' },
      { title: 'Backend Developer', status: 'approved', type: 'full-time', pkg: 1500000, loc: 'Pune' },
      { title: 'DevOps Trainee', status: 'pending', type: 'internship', pkg: 500000, loc: 'Hyderabad' },
      { title: 'Data Analyst', status: 'pending', type: 'full-time', pkg: 800000, loc: 'Mumbai' },
      { title: 'Cloud Architect', status: 'rejected', type: 'full-time', pkg: 2000000, loc: 'Delhi NCR' },
    ];
    for (const cfg of primaryJobConfigs) {
      const job = await Job.create({
        recruiter_id: primaryRecruiter.id,
        title: cfg.title,
        description: `We are looking for a talented ${cfg.title} to join TechVista Solutions. Strong problem-solving skills and passion for technology required. Competitive salary and great work culture.`,
        job_type: cfg.type,
        location: cfg.loc,
        package: cfg.pkg,
        eligibility_criteria: {
          min_cgpa: 7.0,
          allowed_departments: DEPARTMENTS,
          graduation_year: [2025],
        },
        required_skills: randomSkills(3),
        application_deadline: futureDate(30),
        status: cfg.status,
      });
      allJobs.push(job);
    }

    // --- Jobs posted by OTHER recruiters (all approved, mix of types)
    for (let i = 0; i < 6; i++) {
      const recruiter = allRecruiters[i + 1]; // skip primary
      if (!recruiter) continue;
      const numJobs = randInt(2, 3);
      for (let j = 0; j < numJobs; j++) {
        const title = pick(JOB_TITLES);
        const job = await Job.create({
          recruiter_id: recruiter.id,
          title,
          description: `${recruiter.company_name} is hiring a ${title}. Join our innovative team and work on cutting-edge technologies. Great benefits and career growth opportunities.`,
          job_type: j % 2 === 0 ? 'full-time' : 'internship',
          location: pick(LOCATIONS),
          package: randInt(5, 25) * 100000,
          eligibility_criteria: {
            min_cgpa: parseFloat((6.0 + Math.random() * 2).toFixed(1)),
            allowed_departments: DEPARTMENTS,
            graduation_year: [2025],
          },
          required_skills: randomSkills(randInt(2, 4)),
          application_deadline: futureDate(randInt(15, 60)),
          status: 'approved',
        });
        allJobs.push(job);
      }
    }
    // 3 pending jobs from other recruiters (for admin to test approval)
    for (let i = 0; i < 3; i++) {
      const recruiter = allRecruiters[i + 1];
      if (!recruiter) continue;
      const title = pick(JOB_TITLES);
      const job = await Job.create({
        recruiter_id: recruiter.id,
        title: `${title} (New Opening)`,
        description: `Exciting new opening for ${title} at ${recruiter.company_name}. Apply now!`,
        job_type: 'full-time',
        location: pick(LOCATIONS),
        package: randInt(8, 20) * 100000,
        eligibility_criteria: {
          min_cgpa: 7.0,
          allowed_departments: DEPARTMENTS,
          graduation_year: [2025],
        },
        required_skills: randomSkills(3),
        application_deadline: futureDate(45),
        status: 'pending',
      });
      allJobs.push(job);
    }

    const approvedJobs = allJobs.filter(j => j.status === 'approved');
    const pendingJobs = allJobs.filter(j => j.status === 'pending');
    const rejectedJobs = allJobs.filter(j => j.status === 'rejected');
    console.log(`   ✓ ${approvedJobs.length} approved, ${pendingJobs.length} pending, ${rejectedJobs.length} rejected`);

    // ═══════════════════════════════════════════
    // 7. APPLICATIONS — all status types
    // ═══════════════════════════════════════════
    console.log('📝 Creating applications...');
    const allApplications = [];
    const approvedStudents = allStudents.filter(s => s.is_approved);

    // Primary student: apply to 5 approved jobs with varied statuses
    const primaryApps = [
      { jobIdx: 0, status: 'applied' },      // applied, waiting
      { jobIdx: 1, status: 'shortlisted' },   // shortlisted
      { jobIdx: 2, status: 'selected' },       // selected!
      { jobIdx: 3, status: 'applied' },        // applied to an approved job from other recruiter
      { jobIdx: 4, status: 'rejected' },       // rejected
    ];
    for (const cfg of primaryApps) {
      const job = approvedJobs[cfg.jobIdx % approvedJobs.length];
      const app = await Application.create({
        student_id: primaryStudent.id,
        job_id: job.id,
        status: cfg.status,
      });
      allApplications.push({ app, studentId: primaryStudent.id, jobId: job.id, status: cfg.status });
    }

    // Other students: apply to random approved jobs
    for (const student of approvedStudents.slice(1)) { // skip primary
      const numApps = randInt(2, 5);
      const jobsToApply = [...approvedJobs].sort(() => 0.5 - Math.random()).slice(0, numApps);
      for (const job of jobsToApply) {
        const statusRoll = Math.random();
        let status = 'applied';
        if (statusRoll > 0.4) status = 'shortlisted';
        if (statusRoll > 0.65) status = 'selected';
        if (statusRoll > 0.85) status = 'rejected';

        try {
          const app = await Application.create({
            student_id: student.id,
            job_id: job.id,
            status,
          });
          allApplications.push({ app, studentId: student.id, jobId: job.id, status });
        } catch (e) {
          // unique constraint — skip
        }
      }
    }
    const appCounts = {
      applied: allApplications.filter(a => a.status === 'applied').length,
      shortlisted: allApplications.filter(a => a.status === 'shortlisted').length,
      selected: allApplications.filter(a => a.status === 'selected').length,
      rejected: allApplications.filter(a => a.status === 'rejected').length,
    };
    console.log(`   ✓ ${allApplications.length} total — applied:${appCounts.applied} shortlisted:${appCounts.shortlisted} selected:${appCounts.selected} rejected:${appCounts.rejected}`);

    // ═══════════════════════════════════════════
    // 8. INTERVIEWS — scheduled, completed, cancelled
    // ═══════════════════════════════════════════
    console.log('📅 Creating interviews...');
    let interviewCount = 0;

    // Interviews for shortlisted/selected applications
    for (const { app, status } of allApplications) {
      if (status === 'shortlisted' || status === 'selected') {
        const intStatus = status === 'selected' ? 'completed' : 'scheduled';
        await Interview.create({
          application_id: app.id,
          interview_date: status === 'selected' ? pastDate(randInt(5, 15)) : futureDate(randInt(2, 14)),
          interview_time: `${randInt(9, 17)}:00:00`,
          interview_mode: Math.random() > 0.4 ? 'online' : 'offline',
          interview_link: Math.random() > 0.4 ? `https://meet.google.com/${Math.random().toString(36).substr(2, 8)}` : null,
          status: intStatus,
        });
        interviewCount++;
      }
    }
    // A couple of cancelled interviews
    const appliedApps = allApplications.filter(a => a.status === 'rejected');
    for (let i = 0; i < Math.min(3, appliedApps.length); i++) {
      await Interview.create({
        application_id: appliedApps[i].app.id,
        interview_date: pastDate(randInt(1, 10)),
        interview_time: '14:00:00',
        interview_mode: 'online',
        interview_link: null,
        status: 'cancelled',
      });
      interviewCount++;
    }
    console.log(`   ✓ ${interviewCount} interviews created`);

    // ═══════════════════════════════════════════
    // 9. PLACEMENTS — for selected students + historical
    // ═══════════════════════════════════════════
    console.log('🏆 Creating placements...');
    let placementCount = 0;
    const placedStudentIds = new Set();

    // Placements from selected applications
    for (const { app, studentId, jobId, status } of allApplications) {
      if (status === 'selected' && !placedStudentIds.has(studentId)) {
        const job = allJobs.find(j => j.id === jobId);
        const recruiter = allRecruiters.find(r => r.id === job?.recruiter_id);
        await Placement.create({
          student_id: studentId,
          job_id: jobId,
          company_name: recruiter?.company_name || 'Tech Company',
          package: job?.package || 1000000,
          placement_year: 2025,
          is_featured: Math.random() > 0.6,
        });
        placedStudentIds.add(studentId);
        placementCount++;
      }
    }

    // Historical/gallery placements (no student link — for public gallery)
    const galleryCompanies = [
      'Google', 'Microsoft', 'Amazon', 'Apple', 'Meta', 'Netflix',
      'Adobe', 'Salesforce', 'Oracle', 'IBM', 'Flipkart', 'Zomato',
    ];
    for (let year = 2021; year <= 2024; year++) {
      for (let i = 0; i < 5; i++) {
        await Placement.create({
          student_id: null,
          company_name: pick(galleryCompanies),
          package: randInt(8, 40) * 100000,
          placement_year: year,
          is_featured: Math.random() > 0.7,
        });
        placementCount++;
      }
    }
    console.log(`   ✓ ${placementCount} placements created`);

    // ═══════════════════════════════════════════
    // 10. NOTIFICATIONS (for primary student)
    // ═══════════════════════════════════════════
    console.log('🔔 Creating notifications...');
    const notifications = [
      { title: 'Profile Approved', message: 'Your student profile has been approved by the admin. You can now apply for jobs.', type: 'success' },
      { title: 'New Job Posted', message: 'Google India has posted a new position: Software Engineer. Check it out!', type: 'info' },
      { title: 'Application Shortlisted', message: 'Congratulations! Your application for Frontend Intern at TechVista Solutions has been shortlisted.', type: 'success' },
      { title: 'Interview Scheduled', message: 'An interview has been scheduled for your application at TechVista Solutions on upcoming dates.', type: 'info' },
      { title: 'Application Update', message: 'Your application for Backend Developer has been reviewed.', type: 'info' },
    ];
    for (const n of notifications) {
      await Notification.create({
        user_id: primaryStudentUser.id,
        title: n.title,
        message: n.message,
        type: n.type,
        is_read: Math.random() > 0.5,
      });
    }
    console.log('   ✓ 5 notifications created\n');

    // ═══════════════════════════════════════════
    //  SUMMARY
    // ═══════════════════════════════════════════
    console.log('═══════════════════════════════════════════════════');
    console.log('  ✅ SEED COMPLETED SUCCESSFULLY!');
    console.log('═══════════════════════════════════════════════════');
    console.log('');
    console.log('  📊 Data Summary:');
    console.log(`     Users:         ${1 + 1 + 1 + 20 + 8} (1 admin + 1 student + 1 recruiter + 20 students + 8 recruiters)`);
    console.log(`     Students:      21 total (17 approved, 4 pending)`);
    console.log(`     Recruiters:    9 total (7 verified, 2 pending)`);
    console.log(`     Jobs:          ${allJobs.length} (${approvedJobs.length} approved, ${pendingJobs.length} pending, ${rejectedJobs.length} rejected)`);
    console.log(`     Applications:  ${allApplications.length}`);
    console.log(`     Interviews:    ${interviewCount}`);
    console.log(`     Placements:    ${placementCount}`);
    console.log(`     Notifications: 5`);
    console.log('');
    console.log('  🔑 LOGIN CREDENTIALS:');
    console.log('  ┌──────────────────────────────────────────────┐');
    console.log('  │  Admin:      admin@gmail.com    / admin@123       │');
    console.log('  │  Student:    student1@placement.edu / Test1234    │');
    console.log('  │  Recruiter:  recruiter1@google.com / Test1234     │');
    console.log('  │  TCS:        hr@tcs.com         / Test1234        │');
    console.log('  │  Wipro:      hr@wipro.com       / Test1234        │');
    console.log('  │  Others:     student[1-20]@college.edu / Test@12345│');
    console.log('  └──────────────────────────────────────────────┘');
    console.log('');
    console.log('  🧪 Test Scenarios Covered:');
    console.log('     ✓ Student login, profile view/edit, resume/photo upload');
    console.log('     ✓ Browse jobs with eligibility check');
    console.log('     ✓ Apply for jobs (deadline & eligibility validation)');
    console.log('     ✓ Track applications (all 4 statuses)');
    console.log('     ✓ View scheduled interviews');
    console.log('     ✓ Recruiter profile management');
    console.log('     ✓ Recruiter post job, view jobs, manage applications');
    console.log('     ✓ Recruiter schedule interviews, change app status');
    console.log('     ✓ Admin dashboard stats');
    console.log('     ✓ Admin approve/reject students');
    console.log('     ✓ Admin verify/reject recruiters');
    console.log('     ✓ Admin approve/reject jobs');
    console.log('     ✓ Admin add placements');
    console.log('     ✓ Public placement gallery (multi-year data)');
    console.log('     ✓ Notifications');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();

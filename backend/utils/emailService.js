/**
 * Email Service
 * Handles all email sending functionality using nodemailer
 */

const nodemailer = require('nodemailer');
const {
    welcomeTemplate,
    applicationStatusTemplate,
    interviewTemplate,
    approvalStatusTemplate
} = require('./emailTemplates');

// Create reusable transporter
const createTransporter = () => {
    return nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT) || 587,
        secure: false, // true for 465, false for other ports
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });
};

/**
 * Base function to send email
 * @param {string} to - Recipient email address
 * @param {string} subject - Email subject
 * @param {string} html - HTML content of the email
 * @returns {Promise<boolean>} - Success status
 */
const sendEmail = async (to, subject, html) => {
    try {
        // Skip if email credentials not configured
        if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
            console.log('[Email Service] SMTP credentials not configured. Skipping email.');
            return false;
        }

        const transporter = createTransporter();

        const mailOptions = {
            from: process.env.EMAIL_FROM || process.env.SMTP_USER,
            to,
            subject,
            html
        };

        const info = await transporter.sendMail(mailOptions);
        console.log(`[Email Service] Email sent successfully to ${to}. Message ID: ${info.messageId}`);
        return true;
    } catch (error) {
        console.error('[Email Service] Failed to send email:', error.message);
        return false;
    }
};

/**
 * Send welcome email on registration
 * @param {string} email - User email
 * @param {string} role - User role (student/recruiter/admin)
 */
const sendWelcomeEmail = async (email, role) => {
    console.log(`[Email Service] Sending welcome email to: ${email} (role: ${role})`);
    const subject = 'Welcome to Placement Portal!';
    const html = welcomeTemplate(role);
    return sendEmail(email, subject, html);
};

/**
 * Send application status update email
 * @param {string} email - Student email
 * @param {string} studentName - Student's name
 * @param {string} jobTitle - Job title
 * @param {string} companyName - Company name
 * @param {string} status - New status (shortlisted/rejected/selected)
 */
const sendApplicationStatusEmail = async (email, studentName, jobTitle, companyName, status) => {
    const statusSubjects = {
        shortlisted: `🌟 You've been shortlisted for ${jobTitle} at ${companyName}`,
        rejected: `Application Update - ${jobTitle} at ${companyName}`,
        selected: `🎊 Congratulations! Selected for ${jobTitle} at ${companyName}`
    };

    const subject = statusSubjects[status] || `Application Status Update - ${jobTitle}`;
    const html = applicationStatusTemplate(studentName, jobTitle, companyName, status);
    return sendEmail(email, subject, html);
};

/**
 * Send interview scheduled email
 * @param {string} email - Student email
 * @param {string} studentName - Student's name
 * @param {string} jobTitle - Job title
 * @param {string} companyName - Company name
 * @param {string} date - Interview date
 * @param {string} time - Interview time
 * @param {string} mode - Interview mode (online/offline)
 * @param {string} link - Meeting link (for online)
 * @param {string} location - Location (for offline)
 */
const sendInterviewEmail = async (email, studentName, jobTitle, companyName, date, time, mode, link, location) => {
    const subject = `📅 Interview Scheduled - ${jobTitle} at ${companyName}`;
    const html = interviewTemplate(studentName, jobTitle, companyName, date, time, mode, link, location);
    return sendEmail(email, subject, html);
};

/**
 * Send admin approval/disapproval email
 * @param {string} email - Student email
 * @param {string} studentName - Student's name
 * @param {boolean} isApproved - Approval status
 */
const sendApprovalStatusEmail = async (email, studentName, isApproved) => {
    console.log(`[Email Service] Sending approval email to: ${email} (student: ${studentName}, approved: ${isApproved})`);
    const subject = isApproved
        ? '✅ Your Placement Portal Account has been Approved!'
        : 'Placement Portal Account Status Update';
    const html = approvalStatusTemplate(studentName, isApproved);
    return sendEmail(email, subject, html);
};

module.exports = {
    sendEmail,
    sendWelcomeEmail,
    sendApplicationStatusEmail,
    sendInterviewEmail,
    sendApprovalStatusEmail
};

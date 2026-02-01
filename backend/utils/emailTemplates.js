/**
 * Email Templates
 * HTML email templates for various notification types
 */

// Base template wrapper with professional styling
const baseTemplate = (content) => `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background: #ffffff;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            overflow: hidden;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
        }
        .content {
            padding: 30px;
        }
        .button {
            display: inline-block;
            padding: 12px 30px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            border-radius: 5px;
            margin: 20px 0;
        }
        .footer {
            background: #f8f9fa;
            padding: 20px;
            text-align: center;
            color: #666;
            font-size: 12px;
        }
        .highlight {
            background: #e8f4fd;
            padding: 15px;
            border-radius: 5px;
            border-left: 4px solid #667eea;
            margin: 15px 0;
        }
        .status-approved { color: #28a745; font-weight: bold; }
        .status-rejected { color: #dc3545; font-weight: bold; }
        .status-shortlisted { color: #ffc107; font-weight: bold; }
        .status-selected { color: #28a745; font-weight: bold; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎓 Placement Portal</h1>
        </div>
        <div class="content">
            ${content}
        </div>
        <div class="footer">
            <p>This is an automated message from the Placement Portal.</p>
            <p>© ${new Date().getFullYear()} Placement Portal. All rights reserved.</p>
        </div>
    </div>
</body>
</html>
`;

/**
 * Welcome email template for new registrations
 */
const welcomeTemplate = (role) => {
    const roleMessages = {
        student: 'You can now browse job opportunities and apply to positions that match your profile.',
        recruiter: 'You can start posting job opportunities once your account is verified by the admin.',
        admin: 'You have full access to manage the placement portal.'
    };

    return baseTemplate(`
        <h2>Welcome to the Placement Portal! 🎉</h2>
        <p>Thank you for registering with our Placement Portal.</p>
        <p>Your account has been created as a <strong>${role}</strong>.</p>
        <div class="highlight">
            ${roleMessages[role] || 'Welcome to the platform!'}
        </div>
        <p>If you have any questions, feel free to contact the placement cell.</p>
        <p>Best regards,<br>Placement Portal Team</p>
    `);
};

/**
 * Application status update email template
 */
const applicationStatusTemplate = (studentName, jobTitle, companyName, status) => {
    const statusMessages = {
        shortlisted: {
            title: 'Great News! You\'ve Been Shortlisted 🌟',
            message: 'Congratulations! Your application has been shortlisted for further consideration.',
            class: 'status-shortlisted'
        },
        rejected: {
            title: 'Application Update',
            message: 'We regret to inform you that your application was not selected for this position. Don\'t be discouraged - keep applying to other opportunities!',
            class: 'status-rejected'
        },
        selected: {
            title: 'Congratulations! You\'ve Been Selected! 🎊',
            message: 'We are thrilled to inform you that you have been selected for the position! The company will contact you with next steps.',
            class: 'status-selected'
        }
    };

    const statusInfo = statusMessages[status] || {
        title: 'Application Status Update',
        message: `Your application status has been updated to: ${status}`,
        class: ''
    };

    return baseTemplate(`
        <h2>${statusInfo.title}</h2>
        <p>Dear ${studentName},</p>
        <p>${statusInfo.message}</p>
        <div class="highlight">
            <p><strong>Job Title:</strong> ${jobTitle}</p>
            <p><strong>Company:</strong> ${companyName}</p>
            <p><strong>Status:</strong> <span class="${statusInfo.class}">${status.toUpperCase()}</span></p>
        </div>
        <p>Best regards,<br>Placement Portal Team</p>
    `);
};

/**
 * Interview scheduled email template
 */
const interviewTemplate = (studentName, jobTitle, companyName, date, time, mode, link, location) => {
    const meetingDetails = mode === 'online'
        ? `<p><strong>Meeting Link:</strong> <a href="${link}">${link}</a></p>`
        : `<p><strong>Location:</strong> ${location}</p>`;

    return baseTemplate(`
        <h2>Interview Scheduled! 📅</h2>
        <p>Dear ${studentName},</p>
        <p>Great news! An interview has been scheduled for your application.</p>
        <div class="highlight">
            <p><strong>Job Title:</strong> ${jobTitle}</p>
            <p><strong>Company:</strong> ${companyName}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Time:</strong> ${time}</p>
            <p><strong>Mode:</strong> ${mode === 'online' ? 'Online (Virtual)' : 'In-Person'}</p>
            ${meetingDetails}
        </div>
        <p><strong>Tips for the interview:</strong></p>
        <ul>
            <li>Be ready 10 minutes before the scheduled time</li>
            <li>Have your resume ready for reference</li>
            <li>Prepare questions about the role and company</li>
            ${mode === 'online' ? '<li>Test your camera and microphone beforehand</li>' : '<li>Dress professionally and carry all necessary documents</li>'}
        </ul>
        <p>Good luck! 🍀</p>
        <p>Best regards,<br>Placement Portal Team</p>
    `);
};

/**
 * Admin approval status email template
 */
const approvalStatusTemplate = (studentName, isApproved) => {
    if (isApproved) {
        return baseTemplate(`
            <h2>Account Approved! ✅</h2>
            <p>Dear ${studentName},</p>
            <p>Great news! Your student account has been <span class="status-approved">APPROVED</span> by the admin.</p>
            <div class="highlight">
                <p>You now have full access to:</p>
                <ul>
                    <li>Browse all job postings</li>
                    <li>Apply to positions matching your profile</li>
                    <li>Track your application status</li>
                    <li>Receive interview notifications</li>
                </ul>
            </div>
            <p>Start exploring opportunities now!</p>
            <p>Best regards,<br>Placement Portal Team</p>
        `);
    } else {
        return baseTemplate(`
            <h2>Account Status Update</h2>
            <p>Dear ${studentName},</p>
            <p>Your account has been <span class="status-rejected">NOT APPROVED</span> at this time.</p>
            <div class="highlight">
                <p>This could be due to:</p>
                <ul>
                    <li>Incomplete profile information</li>
                    <li>Missing or invalid documents</li>
                    <li>Verification requirements not met</li>
                </ul>
            </div>
            <p>Please contact the placement cell for more information on how to resolve this.</p>
            <p>Best regards,<br>Placement Portal Team</p>
        `);
    }
};

module.exports = {
    welcomeTemplate,
    applicationStatusTemplate,
    interviewTemplate,
    approvalStatusTemplate
};

/**
 * Test Email Script
 * Run with: node scripts/testEmail.js
 * 
 * Before running, update .env with your SMTP credentials
 */

require('dotenv').config();
const { sendEmail } = require('../utils/emailService');
const { welcomeTemplate } = require('../utils/emailTemplates');

const testEmail = async () => {
    console.log('=== Email Service Test ===\n');

    // Check configuration
    console.log('Configuration:');
    console.log(`  SMTP_HOST: ${process.env.SMTP_HOST || '(not set)'}`);
    console.log(`  SMTP_PORT: ${process.env.SMTP_PORT || '(not set)'}`);
    console.log(`  SMTP_USER: ${process.env.SMTP_USER ? '[configured]' : '(not set)'}`);
    console.log(`  SMTP_PASS: ${process.env.SMTP_PASS ? '[configured]' : '(not set)'}`);
    console.log(`  EMAIL_FROM: ${process.env.EMAIL_FROM || '(not set)'}`);
    console.log('');

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.log('❌ SMTP credentials not configured in .env file.');
        console.log('   Please update SMTP_USER and SMTP_PASS in backend/.env');
        console.log('   For Gmail, use an App Password (not your regular password).');
        return;
    }

    // Get test email from command line argument or use SMTP_USER
    const testRecipient = process.argv[2] || process.env.SMTP_USER;
    console.log(`Sending test email to: ${testRecipient}`);

    try {
        const result = await sendEmail(
            testRecipient,
            '🧪 Placement Portal - Test Email',
            welcomeTemplate('student')
        );

        if (result) {
            console.log('\n✅ Test email sent successfully!');
            console.log('   Check your inbox (and spam folder) for the email.');
        } else {
            console.log('\n❌ Failed to send test email.');
        }
    } catch (error) {
        console.error('\n❌ Error:', error.message);
    }
};

testEmail();

const nodemailer = require('nodemailer');

// Get email configuration
const emailPort = parseInt(process.env.EMAIL_PORT) || 587;
const emailHost = process.env.EMAIL_HOST || 'smtp.hostinger.com';

// Port 465 requires secure: true (SSL), Port 587 requires secure: false (TLS)
const isSecure = emailPort === 465;

// Create reusable transporter
const transporter = nodemailer.createTransport({
  host: emailHost,
  port: emailPort,
  secure: isSecure, // true for 465 (SSL), false for 587 (TLS)
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Email account password
  },
  tls: {
    rejectUnauthorized: false // For Hostinger SMTP
  }
});

// Verify transporter configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('❌ [EMAIL] Email service configuration error:');
    console.error('📧 [EMAIL] Host:', emailHost);
    console.error('📧 [EMAIL] Port:', emailPort, `(${isSecure ? 'SSL' : 'TLS'})`);
    console.error('📧 [EMAIL] User:', process.env.EMAIL_USER || 'Not set');
    console.error('📧 [EMAIL] Error:', error.message);
    console.error('📧 [EMAIL] Full Error:', error);
  } else {
    console.log('✅ [EMAIL] Email service is ready to send emails');
    console.log('📧 [EMAIL] Host:', emailHost);
    console.log('📧 [EMAIL] Port:', emailPort, `(${isSecure ? 'SSL' : 'TLS'})`);
    console.log('📧 [EMAIL] From:', process.env.EMAIL_USER || 'Not set');
  }
});

// Send welcome email
exports.sendWelcomeEmail = async (userEmail, userName) => {
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📧 [EMAIL] Attempting to send welcome email');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📧 [EMAIL] To:', userEmail);
  console.log('👤 [EMAIL] User Name:', userName);
  console.log('⏰ [EMAIL] Time:', new Date().toLocaleString());
  
  // Check if email credentials are configured
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('⚠️ [EMAIL] Email credentials not configured, skipping welcome email');
    console.log('📧 [EMAIL] EMAIL_USER:', process.env.EMAIL_USER || 'Not set');
    console.log('📧 [EMAIL] EMAIL_PASS:', process.env.EMAIL_PASS ? 'Set' : 'Not set');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    return { success: false, error: 'Email credentials not configured' };
  }

  try {
    const mailOptions = {
      from: `"ShopEasy" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: 'Welcome to ShopEasy! 🎉',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to ShopEasy</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #fff; margin: 0; font-size: 28px;">Welcome to ShopEasy! 🎉</h1>
          </div>
          
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
            <p style="font-size: 18px; margin-bottom: 20px;">Hi <strong>${userName}</strong>,</p>
            
            <p style="font-size: 16px; margin-bottom: 20px;">
              Thank you for joining <strong>ShopEasy</strong>! We're excited to have you as part of our community.
            </p>
            
            <p style="font-size: 16px; margin-bottom: 20px;">
              Your account has been created successfully. You can now:
            </p>
            
            <ul style="font-size: 16px; margin-bottom: 20px; padding-left: 20px;">
              <li>Browse our amazing collection of products</li>
              <li>Add items to your cart</li>
              <li>Place orders with secure payment options</li>
              <li>Track your orders in real-time</li>
            </ul>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.CLIENT_URL || 'http://localhost:3000'}" 
                 style="background: #667eea; color: #fff; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-size: 16px; font-weight: bold;">
                Start Shopping Now
              </a>
            </div>
            
            <p style="font-size: 14px; color: #666; margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px;">
              If you have any questions, feel free to contact our support team.
            </p>
            
            <p style="font-size: 14px; color: #666; margin-top: 10px;">
              Best regards,<br>
              <strong>The ShopEasy Team</strong>
            </p>
          </div>
          
          <div style="text-align: center; margin-top: 20px; padding: 20px; color: #999; font-size: 12px;">
            <p>This is an automated email. Please do not reply to this message.</p>
            <p>&copy; ${new Date().getFullYear()} ShopEasy. All rights reserved.</p>
          </div>
        </body>
        </html>
      `,
      text: `
        Welcome to ShopEasy! 🎉
        
        Hi ${userName},
        
        Thank you for joining ShopEasy! We're excited to have you as part of our community.
        
        Your account has been created successfully. You can now:
        - Browse our amazing collection of products
        - Add items to your cart
        - Place orders with secure payment options
        - Track your orders in real-time
        
        Start shopping now: ${process.env.CLIENT_URL || 'http://localhost:3000'}
        
        If you have any questions, feel free to contact our support team.
        
        Best regards,
        The ShopEasy Team
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('\n✅ [EMAIL] Welcome email sent successfully!');
    console.log('📧 [EMAIL] Message ID:', info.messageId);
    console.log('📧 [EMAIL] To:', userEmail);
    console.log('📧 [EMAIL] From:', process.env.EMAIL_USER);
    console.log('⏰ [EMAIL] Sent at:', new Date().toLocaleString());
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.log('\n❌ [EMAIL] Error sending welcome email!');
    console.error('📧 [EMAIL] To:', userEmail);
    console.error('📧 [EMAIL] From:', process.env.EMAIL_USER || 'Not set');
    console.error('📧 [EMAIL] Host:', emailHost);
    console.error('📧 [EMAIL] Port:', emailPort);
    console.error('📧 [EMAIL] Error Code:', error.code);
    console.error('📧 [EMAIL] Error Message:', error.message);
    console.error('⏰ [EMAIL] Error time:', new Date().toLocaleString());
    console.error('📧 [EMAIL] Full Error:', error);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    // Don't throw error - email failure shouldn't break registration
    return { success: false, error: error.message };
  }
};

// Send simple test email
exports.sendTestEmail = async (testEmailAddress) => {
  console.log('📧 [EMAIL] Attempting to send test email to:', testEmailAddress);
  
  // Check if email credentials are configured
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log('⚠️ [EMAIL] Email credentials not configured, skipping test email');
    return { success: false, error: 'Email credentials not configured' };
  }

  try {
    const mailOptions = {
      from: '"Solo Minds" <info@solominds.co.in>',
      to: testEmailAddress || 'test@example.com',
      subject: 'SMTP Test',
      text: 'SMTP test from Nodemailer',
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ [EMAIL] Test email sent successfully!');
    console.log('📧 [EMAIL] Message ID:', info.messageId);
    console.log('📧 [EMAIL] To:', testEmailAddress);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ [EMAIL] Error sending test email:');
    console.error('📧 [EMAIL] To:', testEmailAddress);
    console.error('📧 [EMAIL] Error Code:', error.code);
    console.error('📧 [EMAIL] Error Message:', error.message);
    console.error('📧 [EMAIL] Full Error:', error);
    return { success: false, error: error.message };
  }
};


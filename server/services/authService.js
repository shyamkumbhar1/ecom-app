const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const AppError = require('../utils/AppError');
const emailService = require('./emailService');

// Register user
exports.registerUser = async (userData) => {
  const { name, email, password } = userData;

  // Log registration start
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📝 [REGISTRATION] Starting user registration');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📧 [REGISTRATION] Email:', email);
  console.log('👤 [REGISTRATION] Name:', name);
  console.log('⏰ [REGISTRATION] Time:', new Date().toLocaleString());

  // Check if user exists
  const userExists = await User.findOne({ email });

  if (userExists) {
    console.log('❌ [REGISTRATION] User already exists:', email);
    throw new AppError('User already exists', 400);
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password
  });

  console.log('✅ [REGISTRATION] User created successfully!');
  console.log('🆔 [REGISTRATION] User ID:', user._id);

  // Send welcome email (non-blocking - don't wait for email)
  console.log('\n📧 [REGISTRATION] Initiating welcome email...');
  console.log('📧 [REGISTRATION] Sending welcome email to:', user.email);
  console.log('📧 [REGISTRATION] User name:', user.name);
  console.log('⏰ [REGISTRATION] Email send time:', new Date().toLocaleString());
  
  emailService.sendWelcomeEmail(user.email, user.name)
    .then(result => {
      console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      if (result.success) {
        console.log('✅ [REGISTRATION] Welcome email sent successfully!');
        console.log('📧 [REGISTRATION] Message ID:', result.messageId);
        console.log('📧 [REGISTRATION] To:', user.email);
        console.log('⏰ [REGISTRATION] Email sent at:', new Date().toLocaleString());
      } else {
        console.log('❌ [REGISTRATION] Welcome email failed!');
        console.log('📧 [REGISTRATION] Error:', result.error);
        console.log('⏰ [REGISTRATION] Error time:', new Date().toLocaleString());
      }
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    })
    .catch(err => {
      console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.error('❌ [REGISTRATION] Failed to send welcome email!');
      console.error('📧 [REGISTRATION] To:', user.email);
      console.error('❌ [REGISTRATION] Error:', err.message);
      console.error('⏰ [REGISTRATION] Error time:', new Date().toLocaleString());
      console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
      // Email failure shouldn't break registration
    });

  console.log('✅ [REGISTRATION] Registration completed successfully!');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id)
  };
};

// Login user
exports.loginUser = async (email, password) => {
  // Check if user exists and get password
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw new AppError('Invalid credentials', 401);
  }

  // Check if user is active
  if (!user.isActive) {
    throw new AppError('Account is deactivated', 401);
  }

  // Check password
  const isMatch = await user.matchPassword(password);

  if (!isMatch) {
    throw new AppError('Invalid credentials', 401);
  }

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id)
  };
};

// Get user by ID
exports.getUserById = async (userId) => {
  const user = await User.findById(userId).select('-password');
  
  if (!user) {
    throw new AppError('User not found', 404);
  }

  return user;
};


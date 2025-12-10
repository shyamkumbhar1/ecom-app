# Setup Guide

## Quick Start

### 1. Backend Setup

```bash
cd server
npm install
```

Create `.env` file in `server/` directory:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRES_IN=7d
BCRYPT_SALT=10
UPLOAD_PATH=./uploads/products
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=jpg,jpeg,png,gif
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=500

# Email Configuration (for Welcome Email)
# For Hostinger SMTP:
EMAIL_HOST=smtp.hostinger.com
EMAIL_PORT=587
EMAIL_USER=info@solominds.co.in
EMAIL_PASS=your-email-password
# Note: Use regular email password, not App Password
```

Start MongoDB (make sure it's running):
```bash
# Windows (if MongoDB is installed as service, it should be running)
# Or start manually:
mongod
```

Create admin account:
```bash
npm run seed
```

Start server:
```bash
npm run dev
```

### 2. Frontend Setup

```bash
cd client
npm install
npm start
```

## Default Admin Login

- Email: `admin@shopeasy.com`
- Password: `admin123`

**Change password after first login!**

## Testing the Application

1. Register a new user account
2. Browse products
3. Add products to cart
4. Checkout and place order
5. Login as admin to manage products and orders

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check MONGO_URI in .env file
- Verify MongoDB is accessible on localhost:27017

### Port Already in Use
- Change PORT in .env file
- Or stop the process using the port

### Image Upload Not Working
- Check uploads directory exists: `server/uploads/products/`
- Verify file permissions
- Check MAX_FILE_SIZE in .env

### CORS Error
- Verify CLIENT_URL in .env matches frontend URL
- Default: http://localhost:3000

### Email Not Sending
- For Hostinger: Use your email account password (not App Password)
- SMTP Host: smtp.hostinger.com
- Port: 587 (TLS) or 465 (SSL)
- Make sure EMAIL_USER and EMAIL_PASS are set correctly in .env
- Check server console for email service status on startup
- If using Gmail: Enable 2-Step Verification and create App Password


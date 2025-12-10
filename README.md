# ShopEasy - E-Commerce Platform

A full-featured e-commerce platform built with MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### User Features
- User Registration & Login
- Browse Products
- Product Details
- Shopping Cart
- Checkout & Order Placement
- Order History & Tracking
- Responsive Design

### Admin Features
- Admin Dashboard with Statistics
- Product Management (Add, Edit, Delete)
- Order Management
- User Management
- AdminLTE Dashboard

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Bcrypt (Password Hashing)
- Multer (File Upload)
- Express-validator
- Helmet (Security)
- CORS
- Rate Limiting

### Frontend
- React
- React Router
- React Bootstrap
- AdminLTE
- Context API
- Axios
- React Toastify

## Project Structure

```
ecommerce-app/
├── server/          # Backend
│   ├── config/     # Database configuration
│   ├── models/     # MongoDB models
│   ├── routes/     # API routes
│   ├── controllers/# Route controllers
│   ├── services/   # Business logic
│   ├── middleware/ # Auth, error handling, upload
│   ├── utils/      # Helper functions
│   └── scripts/    # Seed scripts
├── client/         # Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── utils/
└── docs/          # Documentation
```

## Installation

### 🐳 Quick Start with Docker (Recommended)

**Best for:** Consistent environment across all developers and production.

```bash
# 1. Copy environment file
cp server/env.example.txt server/.env
# Edit server/.env with your credentials

# 2. Start all services (MongoDB + Backend + Frontend)
docker-compose -f docker/docker-compose.yml up -d

# 3. Seed admin user (optional)
docker-compose -f docker/docker-compose.yml exec backend npm run seed

# 4. Access application
# Frontend: http://localhost:3000
# Backend:  http://localhost:5000
```

**For development with hot reload:**
```bash
docker-compose -f docker/docker-compose.dev.yml up -d
```

📖 **Full Docker Guide:** See [DOCKER.md](./DOCKER.md) for detailed instructions.

---

### Manual Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:3000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
BCRYPT_SALT=10
```

5. Start MongoDB (if using local):
```bash
# Make sure MongoDB is running on localhost:27017
```

6. Seed admin account:
```bash
npm run seed
```

7. Start server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## Default Admin Credentials

- Email: `admin@shopeasy.com`
- Password: `admin123`

**Important:** Change the password after first login!

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Cart
- `GET /api/cart` - Get user cart (Protected)
- `POST /api/cart` - Add item to cart (Protected)
- `PUT /api/cart/:id` - Update cart item (Protected)
- `DELETE /api/cart/:id` - Remove item from cart (Protected)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get single order (Protected)
- `GET /api/orders/all` - Get all orders (Admin only)
- `PUT /api/orders/:id/status` - Update order status (Admin only)

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get single user (Admin only)

## Security Features

- JWT Authentication
- Password Hashing (Bcrypt)
- Input Validation
- CORS Configuration
- Rate Limiting
- Helmet Security Headers
- Role-based Access Control
- File Upload Security

## Development

### Backend
```bash
cd server
npm run dev
```

### Frontend
```bash
cd client
npm start
```

## Production Build

### Backend
```bash
cd server
npm start
```

### Frontend
```bash
cd client
npm run build
```

## License

ISC

## Author

Built for portfolio project - MERN Stack (5+ Years Experience)


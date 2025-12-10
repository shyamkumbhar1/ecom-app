# Docker Setup Guide

Docker setup ensures **consistent environment** across all developers (Windows, Mac, Ubuntu) and production servers.

## 📁 Docker Files Structure

All Docker files are organized in the `docker/` folder:

```
docker/
├── docker-compose.yml          # Production setup
├── docker-compose.dev.yml     # Development setup
├── backend/
│   ├── Dockerfile              # Production backend
│   └── Dockerfile.dev         # Development backend
└── frontend/
    ├── Dockerfile              # Production frontend
    ├── Dockerfile.dev         # Development frontend
    └── nginx.conf             # Nginx config
```

## 🚀 Quick Start

### Prerequisites
- Docker Desktop installed ([Download](https://www.docker.com/products/docker-desktop))
- Docker Compose (included with Docker Desktop)

### Production Setup

```bash
# 1. Create .env file in server directory (if not exists)
cp server/env.example.txt server/.env

# 2. Update .env with your credentials:
#    - JWT_SECRET
#    - EMAIL_HOST, EMAIL_USER, EMAIL_PASS
#    - RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET
#    - MAILTRAP_API_TOKEN (optional)

# 3. Build and start all services (from project root)
docker-compose -f docker/docker-compose.yml up -d

# Or from docker folder
cd docker
docker-compose up -d

# 4. Check logs
docker-compose -f docker/docker-compose.yml logs -f

# 5. Access application
#    Frontend: http://localhost:3000
#    Backend:  http://localhost:5000
#    MongoDB:  localhost:27017
```

### Development Setup (Hot Reload)

```bash
# 1. Start development environment (from project root)
docker-compose -f docker/docker-compose.dev.yml up -d

# Or from docker folder
cd docker
docker-compose -f docker-compose.dev.yml up -d

# 2. View logs
docker-compose -f docker/docker-compose.dev.yml logs -f

# 3. Stop services
docker-compose -f docker/docker-compose.dev.yml down
```

## 📋 Common Commands

### Production

```bash
# Start services (from project root)
docker-compose -f docker/docker-compose.yml up -d

# Stop services
docker-compose -f docker/docker-compose.yml down

# Rebuild and start
docker-compose -f docker/docker-compose.yml up -d --build

# View logs
docker-compose -f docker/docker-compose.yml logs -f [service_name]

# Execute command in container
docker-compose -f docker/docker-compose.yml exec backend npm run seed
docker-compose -f docker/docker-compose.yml exec backend npm test

# Remove all data (volumes)
docker-compose -f docker/docker-compose.yml down -v
```

### Development

```bash
# Start dev environment (from project root)
docker-compose -f docker/docker-compose.dev.yml up -d

# Stop dev environment
docker-compose -f docker/docker-compose.dev.yml down

# Rebuild dev containers
docker-compose -f docker/docker-compose.dev.yml up -d --build
```

## 🏗️ Architecture

```
┌─────────────────┐
│   Frontend      │  Port 3000 (nginx)
│   (React)       │
└────────┬────────┘
         │
         │ HTTP
         │
┌────────▼────────┐
│   Backend       │  Port 5000 (Node.js)
│   (Express)     │
└────────┬────────┘
         │
         │ MongoDB
         │
┌────────▼────────┐
│   MongoDB       │  Port 27017
│   (Database)    │
└─────────────────┘
```

## 🔧 Configuration

### Environment Variables

Create `server/.env` file with:

```env
NODE_ENV=production
PORT=5000
CLIENT_URL=http://localhost:3000
MONGO_URI=mongodb://mongodb:27017/ecommerce
JWT_SECRET=your_secret_key
EMAIL_HOST=smtp.hostinger.com
EMAIL_PORT=587
EMAIL_USER=your_email@domain.com
EMAIL_PASS=your_password
# ... other variables
```

**Note:** In Docker, `MONGO_URI` uses service name `mongodb` instead of `localhost`.

### Volume Mounts

- **Backend uploads:** `./server/uploads` → `/app/uploads`
- **MongoDB data:** Persistent volume `mongodb_data`
- **Development:** Code mounted for hot reload

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Check what's using the port
netstat -ano | findstr :5000  # Windows
lsof -i :5000                 # Mac/Linux

# Stop existing containers
docker-compose down
```

### Container Won't Start

```bash
# Check logs
docker-compose logs backend

# Rebuild from scratch
docker-compose down -v
docker-compose up -d --build
```

### Database Connection Issues

```bash
# Check MongoDB health
docker-compose exec mongodb mongosh --eval "db.adminCommand('ping')"

# Verify MONGO_URI in .env
# Should be: mongodb://mongodb:27017/ecommerce
```

### Permission Issues (Linux/Mac)

```bash
# Fix uploads directory permissions
sudo chown -R $USER:$USER server/uploads
```

## 📦 Services

### Backend
- **Image:** Node 20 Alpine
- **Port:** 5000
- **Health Check:** `/api/health`
- **Volumes:** Code, uploads, .env

### Frontend
- **Image:** Nginx Alpine (production) / Node 20 (dev)
- **Port:** 3000
- **Health Check:** `/health`

### MongoDB
- **Image:** MongoDB 7.0
- **Port:** 27017
- **Volume:** Persistent data storage

## 🔄 Workflow

### For New Developer

1. **Clone repository**
   ```bash
   git clone <repo-url>
   cd ecommerce-app
   ```

2. **Copy environment file**
   ```bash
   cp server/env.example.txt server/.env
   # Edit .env with your credentials
   ```

3. **Start Docker**
   ```bash
   docker-compose up -d
   ```

4. **Seed admin user** (optional)
   ```bash
   docker-compose exec backend npm run seed
   ```

5. **Access application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

**Setup time: ~5 minutes** ✅

### For Production Deployment

1. **Build images**
   ```bash
   docker-compose build
   ```

2. **Start services**
   ```bash
   docker-compose up -d
   ```

3. **Verify health**
   ```bash
   curl http://localhost:5000/api/health
   curl http://localhost:3000/health
   ```

## 🎯 Benefits

✅ **Consistent Environment:** Same Node.js, MongoDB versions everywhere  
✅ **Quick Setup:** 5 minutes vs 30+ minutes manual setup  
✅ **Cross-Platform:** Works on Windows, Mac, Ubuntu  
✅ **Isolated:** No conflicts with local Node.js/MongoDB  
✅ **Production-Ready:** Same container = same behavior  
✅ **Easy Scaling:** Add more services easily  

## 📝 Notes

- **Development:** Use `docker-compose.dev.yml` for hot reload
- **Production:** Use `docker-compose.yml` for optimized builds
- **Database:** Data persists in Docker volumes
- **Environment:** `.env` file is mounted (not copied) for security

## 🔐 Security

- Never commit `.env` files
- Use Docker secrets for production
- Keep images updated: `docker-compose pull`
- Use `.dockerignore` to exclude sensitive files


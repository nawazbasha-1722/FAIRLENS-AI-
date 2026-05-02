# 🚀 Complete Setup & Deployment Guide

## AI Ethics & Bias Detection System
**Full-Stack MERN + Flask Implementation**

---

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development)
3. [Docker Deployment](#docker-deployment)
4. [Configuration](#configuration)
5. [Running the System](#running)
6. [API Documentation](#api)
7. [Troubleshooting](#troubleshooting)

---

## 📦 Prerequisites

### System Requirements
- OS: Windows, macOS, or Linux
- CPU: 4+ cores recommended
- RAM: 8GB minimum (16GB recommended)
- Disk: 5GB free space

### Software Requirements
- **Node.js**: v18.x or higher
- **Python**: 3.9 or higher
- **MongoDB**: 5.0+ (or use MongoDB Atlas)
- **Docker**: 20.10+ (for containerized deployment)
- **Git**: Latest version

### Installation

#### Windows
```powershell
# Install Node.js (from nodejs.org)
# Install Python (from python.org)
# Install Docker Desktop (from docker.com)

# Verify installations
node --version
python --version
docker --version
```

#### macOS
```bash
# Using Homebrew
brew install node python mongodb-community docker

# Verify installations
node --version
python --version
docker --version
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt-get update
sudo apt-get install -y nodejs python3 python3-pip mongodb docker.io

# Verify installations
node --version
python3 --version
docker --version
```

---

## 🏠 Local Development Setup

### 1. Clone Repository
```bash
git clone <repository-url>
cd ai-ethics-bias-detection
```

### 2. Setup Backend (Node.js + Express)
```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start development server
npm run dev
# Server runs on http://localhost:3001
```

### 3. Setup Flask ML Microservice
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run Flask server
python app.py
# Server runs on http://localhost:5000
```

### 4. Setup Frontend (React)
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
# Frontend runs on http://localhost:3000
```

### 5. Setup MongoDB (Local)

#### Using MongoDB Community Edition
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
# Start MongoDB from Services or command line
mongod
```

#### Using MongoDB Atlas (Cloud)
1. Create account at mongodb.com/atlas
2. Create cluster and get connection string
3. Update MONGODB_URI in .env

### 6. Verify All Services
```
✅ Frontend: http://localhost:3000
✅ Backend API: http://localhost:3001/api/health
✅ Flask API: http://localhost:5000/api/health
✅ MongoDB: mongodb://localhost:27017
```

---

## 🐳 Docker Deployment

### Prerequisites
- Docker installed and running
- Docker Compose installed

### Build and Run

```bash
# Navigate to project root
cd ai-ethics-bias-detection

# Build all services
docker-compose build

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

### Service URLs (Docker)
```
🌐 Frontend: http://localhost (port 80)
📡 Backend API: http://localhost:3001
🧠 Flask API: http://localhost:5000
💾 MongoDB: mongodb://mongodb:27017
```

### Individual Service Commands
```bash
# Start specific service
docker-compose up -d mongodb
docker-compose up -d flask
docker-compose up -d backend
docker-compose up -d frontend

# View service logs
docker-compose logs -f flask
docker-compose logs -f backend

# Shell into container
docker exec -it bias-detection-flask bash
docker exec -it bias-detection-backend sh
```

---

## ⚙️ Configuration

### Environment Variables (.env)

```env
# Backend (Node.js)
NODE_ENV=production
PORT=3001
MONGODB_URI=mongodb://admin:password@mongodb:27017/bias-detection
FLASK_API_URL=http://localhost:5000
JWT_SECRET=your-secret-key-here

# Flask Configuration
FLASK_ENV=production
UPLOAD_FOLDER=uploads
MAX_FILE_SIZE=50MB
```

### Feature Flags (frontend/.env)
```env
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_FLASK_URL=http://localhost:5000/api
REACT_APP_DEBUG=false
```

---

## 🎯 Running the System

### Option 1: Local Development (Recommended for Development)
```bash
# Terminal 1: Start MongoDB
mongod

# Terminal 2: Start Flask Backend
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python app.py

# Terminal 3: Start Node.js Backend
npm run dev

# Terminal 4: Start React Frontend
cd frontend
npm start
```

### Option 2: Docker (Recommended for Production)
```bash
# Start all services
docker-compose up -d

# Monitor services
docker-compose ps

# View logs
docker-compose logs -f
```

### Health Checks
```bash
# Check Backend API
curl http://localhost:3001/api/health

# Check Flask API
curl http://localhost:5000/api/health

# Check MongoDB
mongosh mongodb://localhost:27017/test
```

---

## 🔌 API Documentation

### Upload Dataset
```http
POST /api/upload
Content-Type: multipart/form-data

file: <CSV file>
sensitive_attribute: gender
```

**Response:**
```json
{
  "success": true,
  "data": {
    "rows": 1000,
    "columns": 15,
    "biasMetrics": {...},
    "fairnessScore": 0.75,
    "riskLevel": "Moderate",
    "analysisId": "507f1f77bcf86cd799439011"
  }
}
```

### Train Model
```http
POST /api/train-model
Content-Type: application/json

{
  "modelType": "logistic_regression",
  "testSize": 0.2,
  "hyperparameters": {
    "C": 1.0,
    "max_iter": 1000
  }
}
```

### Detect Bias
```http
POST /api/detect-bias
Content-Type: application/json

{
  "analysisId": "507f1f77bcf86cd799439011",
  "sensitiveAttribute": "gender"
}
```

### Generate Report
```http
POST /api/generate-report
Content-Type: application/json

{
  "analysisId": "507f1f77bcf86cd799439011",
  "format": "pdf"
}
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port (Unix/Linux/macOS)
lsof -i :3001

# Kill process
kill -9 <PID>

# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

### MongoDB Connection Error
```bash
# Verify MongoDB is running
# macOS
brew services list

# Linux
sudo systemctl status mongod

# Windows
sc query MongoDB
```

### Python Package Issues
```bash
# Clear pip cache
pip cache purge

# Upgrade pip
pip install --upgrade pip

# Reinstall requirements
pip install --force-reinstall -r requirements.txt
```

### Docker Issues
```bash
# Clean up all Docker artifacts
docker system prune -a

# Rebuild images
docker-compose build --no-cache

# Check Docker disk usage
docker system df
```

### Frontend Not Loading
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
```

---

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  React Frontend (Port 80/3000)          │
│              Tailwind CSS + Framer Motion               │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│          Express.js Backend (Port 3001)                 │
│  ┌──────────────────────────────────────────────────┐   │
│  │  API Routes • Middleware • Error Handling        │   │
│  │  File Upload • MongoDB Integration • JWT Auth    │   │
│  └──────────────────────────────────────────────────┘   │
└────┬──────────────────────────┬─────────────────────────┘
     │                          │
┌────▼──────────────┐   ┌──────▼────────────────────────┐
│  MongoDB (Port    │   │  Flask ML Service (Port 5000) │
│  27017)           │   │  ┌──────────────────────────┐ │
│  ┌──────────────┐ │   │  │ Data Processing          │ │
│  │ Analysis     │ │   │  │ Model Training           │ │
│  │ Reports      │ │   │  │ Bias Detection (SHAP)    │ │
│  │ User Data    │ │   │  │ Fair ML Metrics          │ │
│  └──────────────┘ │   │  │ PDF Report Generation    │ │
└───────────────────┘   │  └──────────────────────────┘ │
                        └───────────────────────────────┘
```

---

## 📈 Performance Optimization

### Frontend
- Code splitting & lazy loading
- Memoization for expensive components
- Image optimization
- CSS minification

### Backend
- Request caching
- Connection pooling
- Index optimization
- Query optimization

### ML Service
- Model caching
- Batch processing
- Vectorized operations
- GPU acceleration (optional)

---

## 🔒 Security Considerations

### Production Deployment
1. Enable HTTPS/TLS
2. Set secure JWT secret
3. Use environment-specific configs
4. Implement rate limiting
5. Add input validation
6. Enable CORS properly
7. Use MongoDB authentication
8. Regular security updates

### Environment-Specific Security
```env
# Production
NODE_ENV=production
FLASK_ENV=production
DEBUG=false
JWT_SECRET=<strong-random-secret>

# Development  
NODE_ENV=development
FLASK_ENV=development
DEBUG=true
```

---

## 📞 Support & Documentation

- **GitHub Issues**: [Link to Issues]
- **Documentation**: [Link to Docs]
- **Email**: [Support Email]
- **Discussion Forum**: [Link to Forum]

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## ✨ Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Docker Documentation](https://docs.docker.com/)
- [Fairlearn Documentation](https://fairlearn.org/)

---

**Last Updated**: April 2024
**Version**: 1.0.0

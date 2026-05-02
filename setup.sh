#!/bin/bash

# AI Ethics & Bias Detection System - Quick Start Script
# This script sets up the entire development environment

set -e  # Exit on error

echo "🚀 AI Ethics & Bias Detection System - Quick Start"
echo "=================================================="
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if Node.js is installed
echo -e "${BLUE}✓ Checking prerequisites...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}✗ Node.js not found. Please install it first.${NC}"
    exit 1
fi

if ! command -v python3 &> /dev/null; then
    echo -e "${RED}✗ Python 3 not found. Please install it first.${NC}"
    exit 1
fi

if ! command -v mongod &> /dev/null; then
    echo -e "${YELLOW}⚠ MongoDB not found. Please install it or use MongoDB Atlas.${NC}"
fi

echo -e "${GREEN}✓ All prerequisites found${NC}"
echo ""

# Setup Node.js Backend
echo -e "${BLUE}📦 Setting up Express Backend...${NC}"
npm install
echo -e "${GREEN}✓ Backend dependencies installed${NC}"
echo ""

# Setup Flask Backend
echo -e "${BLUE}🐍 Setting up Flask ML Service...${NC}"
cd backend

if [ ! -d "venv" ]; then
    python3 -m venv venv
    echo -e "${GREEN}✓ Virtual environment created${NC}"
fi

# Activate venv
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "win32" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

pip install --upgrade pip
pip install -r requirements.txt
echo -e "${GREEN}✓ Flask dependencies installed${NC}"
echo ""
cd ..

# Setup Frontend
echo -e "${BLUE}⚛️  Setting up React Frontend...${NC}"
cd frontend

npm install
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"
cd ..
echo ""

# Create .env file if not exists
if [ ! -f ".env" ]; then
    echo -e "${BLUE}📝 Creating .env configuration file...${NC}"
    cat > .env << EOF
# Backend Configuration
NODE_ENV=development
PORT=3001

# MongoDB
MONGODB_URI=mongodb://localhost:27017/bias-detection

# Flask API
FLASK_API_URL=http://localhost:5000

# JWT
JWT_SECRET=development_secret_key_change_in_production

# File Upload
MAX_FILE_SIZE=50mb
UPLOAD_DIR=./uploads
EOF
    echo -e "${GREEN}✓ .env file created${NC}"
else
    echo -e "${YELLOW}✓ .env file already exists${NC}"
fi
echo ""

# Create .env.local for frontend
if [ ! -f "frontend/.env.local" ]; then
    echo -e "${BLUE}📝 Creating frontend .env.local...${NC}"
    cat > frontend/.env.local << EOF
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_FLASK_URL=http://localhost:5000/api
REACT_APP_DEBUG=true
EOF
    echo -e "${GREEN}✓ Frontend .env.local created${NC}"
fi
echo ""

# Create startup instructions
cat > START_DEVELOPMENT.md << 'EOF'
# 🚀 Starting Development Environment

Run each command in a separate terminal:

## Terminal 1: MongoDB
```bash
mongod
```
(or skip if using MongoDB Atlas)

## Terminal 2: Flask ML Service
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python app.py
```

## Terminal 3: Express Backend
```bash
npm run dev
```

## Terminal 4: React Frontend
```bash
cd frontend
npm start
```

## Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api/health
- Flask API: http://localhost:5000/api/health

## Or Use Docker Compose
```bash
docker-compose up -d
# Frontend: http://localhost
# Backend: http://localhost:3001
# Flask: http://localhost:5000
```

Enjoy building! 🎉
EOF

echo ""
echo -e "${GREEN}════════════════════════════════════════${NC}"
echo -e "${GREEN}✓ Setup Complete!${NC}"
echo -e "${GREEN}════════════════════════════════════════${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo ""
echo "1. ${BLUE}Start all services in separate terminals:${NC}"
echo "   - MongoDB:       mongod"
echo "   - Flask:         cd backend && source venv/bin/activate && python app.py"
echo "   - Express:       npm run dev"
echo "   - React:         cd frontend && npm start"
echo ""
echo "2. ${BLUE}Or use Docker:${NC}"
echo "   docker-compose up -d"
echo ""
echo "3. ${BLUE}Open browser:${NC}"
echo "   Frontend: ${BLUE}http://localhost:3000${NC}"
echo "   Backend:  ${BLUE}http://localhost:3001${NC}"
echo ""
echo -e "${GREEN}For detailed instructions, see: START_DEVELOPMENT.md${NC}"
echo ""

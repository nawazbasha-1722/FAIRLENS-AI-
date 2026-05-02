@echo off
REM AI Ethics & Bias Detection System - Quick Start Script for Windows

echo.
echo ================================================
echo AI Ethics Bias Detection System - Quick Start
echo ================================================
echo.

REM Check Node.js
echo Checking prerequisites...
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found. Please install from https://nodejs.org
    exit /b 1
)
echo [OK] Node.js found

REM Check Python
python --version >nul 2>&1
if errorlevel 1 (
    echo [WARNING] Python not found. Please install from https://python.org
    echo.
)

echo.
echo ============================================
echo Setting up project...
echo ============================================
echo.

REM Install Node dependencies
echo [1/4] Installing Express Backend dependencies...
call npm install
if errorlevel 1 (
    echo [ERROR] Failed to install backend dependencies
    exit /b 1
)
echo [OK] Backend dependencies installed
echo.

REM Setup Flask Backend
echo [2/4] Setting up Flask Python environment...
cd backend
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)
echo Activating virtual environment and installing dependencies...
call venv\Scripts\activate.bat
call pip install --upgrade pip
call pip install -r requirements.txt
if errorlevel 1 (
    echo [ERROR] Failed to install Flask dependencies
    cd ..
    exit /b 1
)
echo [OK] Flask environment ready
cd ..
echo.

REM Setup Frontend
echo [3/4] Installing React Frontend dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo [ERROR] Failed to install frontend dependencies
    cd ..
    exit /b 1
)
cd ..
echo [OK] Frontend dependencies installed
echo.

REM Create .env file
echo [4/4] Creating configuration files...
if not exist ".env" (
    (
        echo # Backend Configuration
        echo NODE_ENV=development
        echo PORT=3001
        echo.
        echo # MongoDB
        echo MONGODB_URI=mongodb://localhost:27017/bias-detection
        echo.
        echo # Flask API
        echo FLASK_API_URL=http://localhost:5000
        echo.
        echo # JWT
        echo JWT_SECRET=development_secret_key_change_in_production
        echo.
        echo # File Upload
        echo MAX_FILE_SIZE=50mb
        echo UPLOAD_DIR=./uploads
    ) > .env
    echo [OK] .env file created
) else (
    echo [OK] .env file already exists
)

if not exist "frontend\.env.local" (
    (
        echo REACT_APP_API_URL=http://localhost:3001/api
        echo REACT_APP_FLASK_URL=http://localhost:5000/api
        echo REACT_APP_DEBUG=true
    ) > frontend\.env.local
    echo [OK] Frontend .env.local created
)

echo.
echo ================================================
echo Setup Complete!
echo ================================================
echo.
echo Start the application in separate terminals:
echo.
echo Terminal 1 (MongoDB):
echo   mongod
echo.
echo Terminal 2 (Flask Backend):
echo   cd backend
echo   venv\Scripts\activate
echo   python app.py
echo.
echo Terminal 3 (Express Backend):
echo   npm run dev
echo.
echo Terminal 4 (React Frontend):
echo   cd frontend
echo   npm start
echo.
echo Then open: http://localhost:3000
echo.
echo For Docker setup:
echo   docker-compose up -d
echo.
pause

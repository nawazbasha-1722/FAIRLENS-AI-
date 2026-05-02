# 🚀 Deployment & Setup Guide

## AI Ethics & Bias Detection System - Complete Setup Instructions

---

## 📋 Prerequisites

- **Python 3.8+** (for backend)
- **Node.js 14+** (for frontend)
- **npm** or **yarn** (frontend package manager)
- **Git** (version control)

---

## 🔧 Backend Setup

### Step 1: Install Python Dependencies

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

**Installed Packages:**
- Flask 2.3.3 - Web framework
- Flask-CORS 4.0.0 - Cross-origin support
- pandas 2.0.3 - Data manipulation
- numpy 1.24.3 - Numerical computing
- scikit-learn 1.3.0 - ML models
- matplotlib 3.7.2 - Visualization
- seaborn 0.12.2 - Statistical plots
- reportlab 4.0.4 - PDF generation
- python-dateutil 2.8.2 - Date utilities
- joblib 1.3.2 - Model serialization

### Step 2: Verify Backend Setup

```bash
# Run test suite
python test_system.py

# Expected output: All tests should PASS ✓
```

### Step 3: Start Flask Server

```bash
# From backend directory with venv activated
python app.py

# Expected output:
# ============================================================
# 🚀 AI ETHICS & BIAS DETECTION SYSTEM
# ============================================================
# Starting Flask API server...
# API Documentation: http://localhost:5000/
# ============================================================
```

**Server will run on:** `http://localhost:5000`

---

## 🎨 Frontend Setup

### Step 1: Install Node Dependencies

```bash
cd frontend

# Install dependencies
npm install

# OR use yarn
yarn install
```

**Key Packages:**
- react 18.2.0 - UI framework
- axios 1.6.0 - API client
- chart.js 4.4.0 - Charts
- react-chartjs-2 5.2.0 - React charts
- bootstrap 5.3.0 - Styling
- react-bootstrap 2.9.0 - Bootstrap components
- react-router-dom 6.20.0 - Routing

### Step 2: Configure API Endpoint

Edit `frontend/src/services/api.js` (if needed):

```javascript
const API_BASE_URL = 'http://localhost:5000';
// Update this if backend is on different host/port
```

### Step 3: Start Development Server

```bash
# From frontend directory
npm start

# Expected output:
# > ai-ethics-bias-detection-frontend@1.0.0 start
# > react-scripts start
# 
# On Your Network: http://192.168.x.x:3000
```

**Application will run on:** `http://localhost:3000`

### Step 4: Build for Production

```bash
npm run build

# Output folder: frontend/build
```

---

## 🧪 Running Complete Workflow

### Manual Testing Flow

1. **Start Backend Server** (Terminal 1)
   ```bash
   cd backend
   venv\Scripts\activate  # Windows
   python app.py
   ```

2. **Start Frontend Server** (Terminal 2)
   ```bash
   cd frontend
   npm start
   ```

3. **Access Application**
   - Open browser: `http://localhost:3000`
   - Dashboard will show "API Online" when connected

4. **Complete Test Workflow**
   - Navigate to "Upload Data"
   - Upload a CSV file (e.g., `backend/datasets/sample_student_performance.csv`)
   - Configure preprocessing (select target column, sensitive attributes)
   - Train a model (Logistic Regression/Decision Tree/Random Forest)
   - Detect bias in predictions
   - Evaluate ethics/compliance
   - Generate PDF report

---

## 📊 API Endpoints Reference

| Method | Endpoint | Purpose | Status |
|--------|----------|---------|--------|
| GET | `/` | API info & endpoints | ✅ |
| GET | `/api/health` | Health check | ✅ |
| POST | `/api/upload` | Upload CSV dataset | ✅ |
| POST | `/api/preprocess` | Preprocess & split data | ✅ |
| POST | `/api/train` | Train ML model | ✅ |
| POST | `/api/predict` | Make predictions | ✅ |
| POST | `/api/detect-bias` | Detect bias metrics | ✅ |
| POST | `/api/evaluate-ethics` | Evaluate ethical risks | ✅ |
| POST | `/api/mitigate-bias` | Apply mitigation techniques | ✅ |
| POST | `/api/generate-report` | Generate PDF report | ✅ |
| GET | `/api/download-report/<filename>` | Download report | ✅ |
| GET | `/api/session-status` | Get session status | ✅ |
| POST | `/api/reset-session` | Reset session data | ✅ |

---

## 📁 Directory Structure

```
ai-ethics-bias-detection/
├── backend/
│   ├── app.py                    # Flask main app
│   ├── requirements.txt          # Python dependencies
│   ├── test_system.py           # Test suite
│   ├── src/                     # Core modules
│   │   ├── __init__.py
│   │   ├── data_processor.py
│   │   ├── model_trainer.py
│   │   ├── bias_detector.py
│   │   ├── ethics_evaluator.py
│   │   ├── bias_mitigation.py
│   │   └── report_generator.py
│   ├── datasets/                # Sample data
│   │   ├── sample_student_performance.csv
│   │   ├── sample_hiring_data.csv
│   │   └── sample_loan_data.csv
│   ├── models/                  # Saved ML models
│   ├── reports/                 # Generated PDF reports
│   └── uploads/                 # Uploaded datasets
├── frontend/
│   ├── package.json            # Node dependencies
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   └── src/
│       ├── App.js
│       ├── index.js
│       ├── components/
│       │   ├── Dashboard.js
│       │   ├── DataUpload.js
│       │   ├── ModelTraining.js
│       │   ├── BiasDetection.js
│       │   ├── EthicsEvaluation.js
│       │   ├── BiasMitigation.js
│       │   ├── ReportGeneration.js
│       │   ├── ErrorBoundary.js
│       │   ├── LoadingSpinner.js
│       │   └── charts/
│       │       ├── BiasChart.js
│       │       ├── PerformanceChart.js
│       │       └── RiskChart.js
│       └── services/
│           └── api.js
└── docs/                        # Documentation
```

---

## 🔍 Troubleshooting

### Backend Issues

**Issue: "ModuleNotFoundError: No module named 'flask'"**
- Solution: Activate virtual environment and run `pip install -r requirements.txt`

**Issue: "Address already in use" on port 5000**
- Solution: Change port in app.py line: `app.run(debug=True, host='0.0.0.0', port=5001)`

**Issue: CORS errors**
- Verify CORS is initialized: `CORS(app)` is in app.py
- Frontend URL might be blocked: Update CORS settings if needed

### Frontend Issues

**Issue: "Cannot find module 'axios'"**
- Solution: Run `npm install` in frontend directory

**Issue: "API is offline"**
- Solution: Ensure backend server is running on http://localhost:5000

**Issue: Page blank after build**
- Solution: Check browser console (F12) for errors
- Clear cache: Hard refresh (Ctrl+Shift+R)

---

## 🚀 Production Deployment

### Backend Deployment (Gunicorn)

```bash
# Install gunicorn
pip install gunicorn

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend Deployment (Static Server)

```bash
# Build production version
npm run build

# Deploy 'build' folder to static hosting (Netlify, Vercel, GitHub Pages, etc.)
```

### Using Docker (Optional)

**Backend Dockerfile:**
```dockerfile
FROM python:3.9
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

**Frontend Dockerfile:**
```dockerfile
FROM node:16
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📝 Configuration Files

### Backend: `requirements.txt`
- Contains all Python dependencies with versions
- Update with `pip freeze > requirements.txt` after adding packages

### Frontend: `package.json`
- Contains all Node.js dependencies
- Scripts for start, build, and test

### Environment Variables (Optional)

Create a `.env` file in backend directory:
```
FLASK_ENV=production
FLASK_DEBUG=False
API_HOST=0.0.0.0
API_PORT=5000
```

---

## ✅ Verification Checklist

- [ ] Python 3.8+ installed
- [ ] Node.js 14+ installed
- [ ] Backend virtual environment created
- [ ] `pip install -r requirements.txt` completed
- [ ] `test_system.py` all tests passing
- [ ] Backend server starts without errors
- [ ] `npm install` completed in frontend
- [ ] Frontend server starts without errors
- [ ] Dashboard shows "API Online"
- [ ] Can upload CSV file
- [ ] Can preprocess data
- [ ] Can train model
- [ ] Can detect bias
- [ ] Can evaluate ethics
- [ ] Can generate PDF report

---

## 📞 Support & Documentation

For detailed component documentation, see:
- `BACKEND_README.md` - Backend architecture details
- `FRONTEND_README.md` - Frontend component guide
- `API_DOCUMENTATION.md` - API endpoint specifications
- `USER_GUIDE.md` - User workflow guide

---

## 📄 Version Info

- **Project Version:** 1.0.0
- **Python:** 3.8+
- **Node.js:** 14+
- **Last Updated:** 2026-04-12
- **Status:** ✅ Complete & Production Ready

# Frontend Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites Check
```bash
# Check Node.js version (should be v14+)
node --version

# Check npm version (should be v6+)
npm --version
```

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Start Backend API
In a separate terminal:
```bash
cd backend
python app.py
```

The backend should be running on `http://localhost:5000`

### Step 3: Start Frontend
```bash
cd frontend
npm start
```

The frontend will open automatically at `http://localhost:3000`

## 🎯 Using the Application

### Workflow Steps

1. **Dashboard** - View system status and progress
2. **Upload Data** - Upload a CSV file and configure preprocessing
3. **Train Model** - Select and train a machine learning model
4. **Detect Bias** - Analyze the model for bias across sensitive attributes
5. **Evaluate Ethics** - Assess ethical risks and compliance
6. **Mitigate Bias** (Optional) - Apply bias mitigation techniques
7. **Generate Report** - Create and download a PDF compliance report

### Sample Datasets

Use the provided sample datasets in `backend/datasets/`:
- `sample_student_performance.csv`
- `sample_hiring_data.csv`
- `sample_loan_data.csv`

## 📊 Features Overview

### Interactive Visualizations
- **Performance Charts** - Doughnut charts showing model accuracy, precision, recall, F1-score
- **Bias Charts** - Bar charts comparing fairness metrics
- **Risk Charts** - Radar charts displaying risk assessment

### Real-time Feedback
- Progress indicators
- Success/error notifications
- Loading states
- API status monitoring

### Responsive Design
- Works on desktop, tablet, and mobile
- Touch-friendly interface
- Adaptive layouts

## 🔧 Configuration

### Change API URL
Edit `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000';
```

### Change Port
```bash
PORT=3001 npm start
```

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Kill the process using port 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Backend Not Responding
1. Check if backend is running: `http://localhost:5000/api/health`
2. Restart backend: `python backend/app.py`
3. Check for CORS errors in browser console

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📱 Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🎨 Key Features

### 1. Dashboard
- Real-time workflow progress
- API health status
- System metrics
- Getting started guide

### 2. Data Upload
- Drag-and-drop file upload
- CSV preview
- Column configuration
- Preprocessing options

### 3. Model Training
- 3 ML algorithms (Logistic Regression, Decision Tree, Random Forest)
- Real-time training progress
- Performance metrics visualization
- Interactive charts

### 4. Bias Detection
- 4 fairness metrics
- Group-wise analysis
- Visual bias comparison
- Detailed metrics table

### 5. Ethics Evaluation
- Risk level classification
- Ethical score (0-100)
- Compliance status
- Actionable recommendations
- Risk visualization

### 6. Bias Mitigation
- Multiple mitigation techniques
- Resampling strategies
- Real-time feedback
- Before/after comparison

### 7. Report Generation
- Comprehensive PDF reports
- One-click download
- Professional formatting
- Charts and visualizations

## 💡 Tips

1. **Start with Sample Data** - Use provided datasets to test the system
2. **Follow the Workflow** - Complete steps in order for best results
3. **Check API Status** - Ensure backend is running before starting
4. **Use Chrome DevTools** - For debugging and network inspection
5. **Read Documentation** - Check FRONTEND_README.md for detailed info

## 📚 Additional Resources

- **Frontend Documentation:** `frontend/FRONTEND_README.md`
- **API Documentation:** `docs/API_DOCUMENTATION.md`
- **User Guide:** `docs/USER_GUIDE.md`
- **Main README:** `README.md`

## 🎉 Success!

If you see the dashboard with "API Server Online", you're ready to go!

Start by uploading a dataset and following the workflow steps.

---

**Need Help?** Check the troubleshooting section or review the documentation.

**Happy Testing! 🚀**

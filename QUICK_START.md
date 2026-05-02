# ⚡ Quick Start Guide

## AI Ethics & Bias Detection System - Get Started in 5 Minutes

---

## 🚀 Quick Setup (Windows)

### Backend (Terminal 1)

```batch
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate it
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run tests to verify
python test_system.py

# Start server
python app.py
```

**Expected Output:**
```
============================================================
🚀 AI ETHICS & BIAS DETECTION SYSTEM
============================================================
API Documentation: http://localhost:5000/
```

✅ **Backend running on:** http://localhost:5000

### Frontend (Terminal 2)

```batch
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

**Expected Output:**
```
On Your Network: http://localhost:3000
```

✅ **Frontend running on:** http://localhost:3000

---

## 📊 Test the Complete Workflow

### Step 1: Upload Data (2 min)
1. Open http://localhost:3000 in browser
2. Click "Upload Data" tab
3. Select file: `backend/datasets/sample_student_performance.csv`
4. Click "Upload Dataset"
5. See preview of data

### Step 2: Preprocess Data (1 min)
1. Select Target Column: **admitted**
2. Select Sensitive Columns: **gender**, **region**
3. Click "Preprocess Data"
4. Wait for completion ✓

### Step 3: Train Model (1 min)
1. Click "Train Model" tab
2. Select Model: **Logistic Regression**
3. Click "Train Model"
4. See performance metrics (Accuracy, Precision, Recall, F1)

### Step 4: Detect Bias (1 min)
1. Click "Detect Bias" tab
2. Click "Detect Bias in Predictions"
3. See bias metrics:
   - Demographic Parity
   - Equal Opportunity
   - Disparate Impact
   - Equalized Odds

### Step 5: Evaluate Ethics (1 min)
1. Click "Evaluate Ethics" tab
2. Click "Evaluate Ethical Risks"
3. See ethical report:
   - Risk Level (Low/Moderate/High)
   - Compliance Rate
   - Recommendations

### Step 6: Generate Report (1 min)
1. Click "Report Generation" tab
2. Click "Generate Compliance Report"
3. See report generated
4. Click "Download Report" to save PDF

**Total Time: ~5-7 minutes** ⏱️

---

## 📁 Key Directories

```
Backend:
- app.py                          # Main Flask server
- requirements.txt                # Dependencies
- src/                           # Core modules
- datasets/                      # Sample data
- models/                        # Saved ML models
- reports/                       # Generated PDFs
- uploads/                       # User uploaded files

Frontend:
- src/components/               # React components
- src/services/api.js          # API integration
- package.json                 # Dependencies
```

---

## 🛠️ Common Tasks

### Change API Port
**File:** `backend/app.py` (Line ~510)
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Change 5000 to 5001
```

Then update frontend:
**File:** `frontend/src/services/api.js` (Line 3)
```javascript
const API_BASE_URL = 'http://localhost:5001';
```

### Use Different Dataset
Replace in frontend upload:
```
backend/datasets/sample_student_performance.csv
→ backend/datasets/sample_hiring_data.csv
→ backend/datasets/sample_loan_data.csv
```

### Change Model Type
In Model Training step, select from:
- Logistic Regression (fastest)
- Decision Tree (interpretable)
- Random Forest (most accurate)

---

## ✅ Verification Checklist

- [ ] Backend terminal shows: "API Documentation: http://localhost:5000/"
- [ ] Frontend terminal shows: "On Your Network: http://localhost:3000"
- [ ] Dashboard shows "API Online" (green indicator)
- [ ] Can upload CSV file successfully
- [ ] Model trains and shows accuracy metrics
- [ ] Bias detection shows 4 metrics
- [ ] Ethics evaluation shows risk level
- [ ] PDF report downloads successfully

---

## 🆘 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| "ModuleNotFoundError: flask" | Run `pip install -r requirements.txt` |
| "Port 5000 already in use" | Change port in app.py line 510 |
| "Cannot find module 'axios'" | Run `npm install` in frontend directory |
| "API is offline" | Verify backend running: http://localhost:5000/api/health |
| "Page shows blank" | Open DevTools (F12), check for errors |
| "File upload fails" | Ensure CSV file, not Excel; max 16MB |

---

## 📊 System Requirements

- **Python:** 3.8+
- **Node.js:** 14+
- **RAM:** 2GB+ (4GB recommended)
- **Disk:** 500MB free space
- **Browser:** Chrome, Firefox, Safari, Edge (latest versions)

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Project overview |
| `PROJECT_SUMMARY.md` | Architecture & highlights |
| `QUICKSTART.md` | Getting started |
| `DEPLOYMENT_GUIDE.md` | Full setup instructions |
| `VERIFICATION_REPORT.md` | Complete verification |
| `API_DOCUMENTATION.md` | API endpoint details |
| `USER_GUIDE.md` | User workflows |

---

## 🎓 What This System Does

1. **Uploads** CSV data files
2. **Processes** data (cleaning, encoding, normalization)
3. **Trains** ML models (Logistic, Tree, Forest)
4. **Detects** bias using 4 fairness metrics
5. **Evaluates** ethical compliance
6. **Mitigates** bias using 4 techniques
7. **Generates** PDF compliance reports

---

## 🎯 Example Workflow

```
Data (CSV)
    ↓
Preprocess
    ↓
Train Model
    ↓
Make Predictions
    ↓
Detect Bias
    ↓
Evaluate Ethics
    ↓
Generate Report (PDF)
```

---

## 💡 Tips

- Use sample datasets first to learn the workflow
- Try different models to see accuracy differences
- Check which sensitive attributes cause bias
- Use mitigation techniques to reduce bias
- Download reports for compliance documentation

---

## 🚀 Next Steps

1. Complete quick workflow above
2. Try with your own CSV data
3. Experiment with different models
4. Review generated PDF reports
5. Explore bias mitigation techniques
6. Deploy to production (see DEPLOYMENT_GUIDE.md)

---

**Status:** ✅ Ready to Use
**Support:** See DEPLOYMENT_GUIDE.md for detailed help
**Questions?** Check documentation files or run test_system.py


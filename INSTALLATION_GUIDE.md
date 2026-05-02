# 📦 Installation & Testing Guide

## Step-by-Step Installation

### 1. Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

**Note:** This may take 5-10 minutes depending on your internet connection.

### 2. Verify Installation

After installation completes, verify all packages are installed:

```bash
pip list | findstr "Flask pandas numpy scikit-learn matplotlib seaborn reportlab"
```

You should see:
- Flask 2.3.3
- pandas 2.0.3
- numpy 1.24.3
- scikit-learn 1.3.0
- matplotlib 3.7.2
- seaborn 0.12.2
- reportlab 4.0.4

### 3. Run Comprehensive Tests

```bash
python test_system.py
```

Expected output:
```
🚀 AI ETHICS & BIAS DETECTION SYSTEM - COMPREHENSIVE TEST
============================================================

TEST 1: DATA PROCESSING
...
✅ ALL TESTS PASSED SUCCESSFULLY!
```

### 4. Start the API Server

```bash
python app.py
```

Expected output:
```
🚀 AI ETHICS & BIAS DETECTION SYSTEM
============================================================
Starting Flask API server...
API Documentation: http://localhost:5000/
```

---

## Manual Testing Checklist

Once the server is running, test each endpoint:

### ✅ Test 1: Health Check
```bash
curl http://localhost:5000/api/health
```

### ✅ Test 2: Upload Dataset
```bash
curl -X POST -F "file=@datasets/sample_student_performance.csv" http://localhost:5000/api/upload
```

### ✅ Test 3: Preprocess Data
```bash
curl -X POST http://localhost:5000/api/preprocess -H "Content-Type: application/json" -d "{\"filepath\":\"uploads/sample_student_performance.csv\",\"target_column\":\"admitted\",\"sensitive_columns\":[\"gender\",\"region\"],\"categorical_columns\":[\"gender\",\"region\",\"family_income\",\"extracurricular\"]}"
```

### ✅ Test 4: Train Model
```bash
curl -X POST http://localhost:5000/api/train -H "Content-Type: application/json" -d "{\"model_type\":\"logistic\"}"
```

### ✅ Test 5: Detect Bias
```bash
curl -X POST http://localhost:5000/api/detect-bias -H "Content-Type: application/json" -d "{\"sensitive_attributes\":[\"gender\",\"region\"]}"
```

### ✅ Test 6: Evaluate Ethics
```bash
curl -X POST http://localhost:5000/api/evaluate-ethics
```

### ✅ Test 7: Generate Report
```bash
curl -X POST http://localhost:5000/api/generate-report
```

### ✅ Test 8: Session Status
```bash
curl http://localhost:5000/api/session-status
```

---

## Troubleshooting

### Issue: "ModuleNotFoundError"
**Solution:** Run `pip install -r requirements.txt` again

### Issue: "Port already in use"
**Solution:** Change port in app.py or kill the process using port 5000

### Issue: "Permission denied"
**Solution:** Run with administrator privileges or change folder permissions

---

## Quick Verification (Without Full Testing)

If you want to verify the system is ready without running all tests:

1. ✅ Check all files exist (see PROJECT_SUMMARY.md)
2. ✅ Verify requirements.txt has all dependencies
3. ✅ Confirm sample datasets are present
4. ✅ Review code for syntax errors (all files created successfully)
5. ✅ Check documentation is complete

---

## System Status

**Core System:** ✅ COMPLETE
- 6 modules implemented
- 12 API endpoints created
- 3 sample datasets included
- 5 documentation files ready

**Testing Status:** ⏳ PENDING INSTALLATION
- Test script created and ready
- Waiting for dependencies to install
- Manual testing can proceed after installation

**Ready for IDP:** ✅ YES (after installation completes)

---

## Next Steps

1. **Wait for pip installation to complete** (currently running)
2. **Run test_system.py** to verify all modules work
3. **Start the API server** with `python app.py`
4. **Test endpoints** using curl or Postman
5. **Generate sample reports** for all 3 datasets
6. **Prepare IDP presentation** using generated reports

---

**Estimated Time to Complete:**
- Installation: 5-10 minutes (in progress)
- Testing: 5 minutes
- Report generation: 2 minutes
- **Total: ~15 minutes**

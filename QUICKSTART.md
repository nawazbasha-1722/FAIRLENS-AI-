# 🚀 Quick Start Guide

## AI Ethics & Bias Detection System

Get up and running in **5 minutes**!

---

## ⚡ Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- 4GB RAM minimum

---

## 📦 Installation

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Create Virtual Environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Linux/Mac:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 🧪 Test the System

Run the comprehensive test script:

```bash
python test_system.py
```

You should see:
```
🚀 AI ETHICS & BIAS DETECTION SYSTEM - COMPREHENSIVE TEST
============================================================

TEST 1: DATA PROCESSING
...
✅ ALL TESTS PASSED SUCCESSFULLY!
```

---

## 🎯 Run the API Server

```bash
python app.py
```

You should see:
```
🚀 AI ETHICS & BIAS DETECTION SYSTEM
============================================================
Starting Flask API server...
API Documentation: http://localhost:5000/
```

---

## 📊 Try a Quick Example

### Option 1: Using curl (Command Line)

**1. Upload Dataset:**
```bash
curl -X POST -F "file=@datasets/sample_student_performance.csv" http://localhost:5000/api/upload
```

**2. Preprocess Data:**
```bash
curl -X POST http://localhost:5000/api/preprocess \
  -H "Content-Type: application/json" \
  -d "{\"filepath\":\"uploads/sample_student_performance.csv\",\"target_column\":\"admitted\",\"sensitive_columns\":[\"gender\",\"region\"],\"categorical_columns\":[\"gender\",\"region\",\"family_income\",\"extracurricular\"]}"
```

**3. Train Model:**
```bash
curl -X POST http://localhost:5000/api/train \
  -H "Content-Type: application/json" \
  -d "{\"model_type\":\"logistic\"}"
```

**4. Detect Bias:**
```bash
curl -X POST http://localhost:5000/api/detect-bias \
  -H "Content-Type: application/json" \
  -d "{\"sensitive_attributes\":[\"gender\",\"region\"]}"
```

**5. Evaluate Ethics:**
```bash
curl -X POST http://localhost:5000/api/evaluate-ethics
```

**6. Generate Report:**
```bash
curl -X POST http://localhost:5000/api/generate-report
```

### Option 2: Using Postman/Insomnia

1. Import the API endpoints from `docs/API_DOCUMENTATION.md`
2. Follow the same sequence as above
3. View responses in the GUI

### Option 3: Using Python Script

Create a file `quick_test.py`:

```python
import requests

BASE_URL = "http://localhost:5000"

# 1. Upload dataset
with open('datasets/sample_student_performance.csv', 'rb') as f:
    files = {'file': f}
    response = requests.post(f"{BASE_URL}/api/upload", files=files)
    print("Upload:", response.json())

# 2. Preprocess
data = {
    "filepath": "uploads/sample_student_performance.csv",
    "target_column": "admitted",
    "sensitive_columns": ["gender", "region"],
    "categorical_columns": ["gender", "region", "family_income", "extracurricular"]
}
response = requests.post(f"{BASE_URL}/api/preprocess", json=data)
print("Preprocess:", response.json())

# 3. Train model
data = {"model_type": "logistic"}
response = requests.post(f"{BASE_URL}/api/train", json=data)
print("Train:", response.json())

# 4. Detect bias
data = {"sensitive_attributes": ["gender", "region"]}
response = requests.post(f"{BASE_URL}/api/detect-bias", json=data)
print("Bias Detection:", response.json())

# 5. Evaluate ethics
response = requests.post(f"{BASE_URL}/api/evaluate-ethics")
print("Ethics:", response.json())

# 6. Generate report
response = requests.post(f"{BASE_URL}/api/generate-report")
print("Report:", response.json())
```

Run it:
```bash
pip install requests
python quick_test.py
```

---

## 📁 Sample Datasets

Three sample datasets are included:

1. **Student Performance** (`datasets/sample_student_performance.csv`)
   - 50 samples
   - Use case: Education admission bias
   - Sensitive: gender, region

2. **Hiring Data** (`datasets/sample_hiring_data.csv`)
   - 50 samples
   - Use case: Recruitment bias
   - Sensitive: gender, ethnicity, age

3. **Loan Approval** (`datasets/sample_loan_data.csv`)
   - 50 samples
   - Use case: Financial services bias
   - Sensitive: gender, age, marital_status

---

## 📖 Next Steps

1. **Read the User Guide:** `docs/USER_GUIDE.md`
2. **Check API Documentation:** `docs/API_DOCUMENTATION.md`
3. **Review IDP Report Template:** `docs/IDP_REPORT_TEMPLATE.md`
4. **Try your own datasets!**

---

## 🐛 Troubleshooting

### Issue: "Module not found" error
**Solution:**
```bash
pip install -r requirements.txt
```

### Issue: "Port already in use"
**Solution:** Change port in `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Changed to 5001
```

### Issue: "Permission denied" on reports folder
**Solution:**
```bash
mkdir reports
chmod 755 reports
```

---

## 💡 Tips

- ✅ Always activate virtual environment before running
- ✅ Check `http://localhost:5000/` for API status
- ✅ Use `/api/session-status` to check current state
- ✅ Use `/api/reset-session` to start fresh
- ✅ Generated reports are in `reports/` folder

---

## 🎓 For IDP Submission

1. Run all tests: `python test_system.py`
2. Generate sample reports for all 3 datasets
3. Take screenshots of results
4. Fill in the IDP report template
5. Include code documentation
6. Prepare presentation slides

---

## 📞 Need Help?

- Check `docs/USER_GUIDE.md` for detailed instructions
- Review `docs/API_DOCUMENTATION.md` for API details
- Look at error messages in console
- Verify all dependencies are installed

---

## ✨ Features Checklist

- ✅ Data preprocessing
- ✅ ML model training (3 algorithms)
- ✅ Bias detection (4 metrics)
- ✅ Ethical risk evaluation
- ✅ Bias mitigation (4 techniques)
- ✅ PDF report generation
- ✅ Visualization charts
- ✅ REST API
- ✅ Sample datasets
- ✅ Complete documentation

---

**Happy Testing! 🎉**

For detailed information, refer to the complete documentation in the `docs/` folder.

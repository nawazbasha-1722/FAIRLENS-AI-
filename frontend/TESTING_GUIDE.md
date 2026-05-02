# Frontend Testing Guide

## 🧪 Complete Testing Instructions

This guide provides step-by-step instructions to test all frontend features and ensure everything works correctly.

---

## Prerequisites

Before testing, ensure:
- ✅ Node.js (v14+) and npm (v6+) are installed
- ✅ Backend API is ready to run
- ✅ You have the sample datasets in `backend/datasets/`

---

## Part 1: Setup & Installation Testing

### Test 1.1: Dependency Installation
```bash
cd frontend
npm install
```

**Expected Result:**
- ✅ All dependencies install without errors
- ✅ No vulnerability warnings (or only low-severity)
- ✅ `node_modules` folder is created

**If Failed:**
- Clear cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`
- Retry: `npm install`

### Test 1.2: Backend Startup
```bash
cd backend
python app.py
```

**Expected Result:**
- ✅ Server starts on `http://localhost:5000`
- ✅ No Python errors
- ✅ Message: "Flask app running on http://localhost:5000"

**Test Backend Health:**
Open browser: `http://localhost:5000/api/health`

**Expected Response:**
```json
{
  "status": "healthy",
  "timestamp": "..."
}
```

### Test 1.3: Frontend Startup
```bash
cd frontend
npm start
```

**Expected Result:**
- ✅ Compiles successfully
- ✅ Opens browser at `http://localhost:3000`
- ✅ No compilation errors
- ✅ No console errors in browser DevTools

**Check Browser Console:**
- Press F12 to open DevTools
- Check Console tab for errors
- Should see no red error messages

---

## Part 2: Visual & UI Testing

### Test 2.1: Initial Page Load

**What to Check:**
1. ✅ Page loads with gradient background
2. ✅ Navigation bar appears at top
3. ✅ "AI Ethics & Bias Detection" logo visible
4. ✅ All navigation links visible (Dashboard, Upload Data, Train Model, etc.)
5. ✅ Footer appears at bottom
6. ✅ Dashboard content displays

**Dashboard Elements:**
- ✅ "API Server Online" green alert (if backend running)
- ✅ Workflow Progress bar at 0%
- ✅ 6 workflow step cards
- ✅ System Information card
- ✅ Getting Started section

### Test 2.2: Navigation Testing

**Test Each Tab:**

1. **Dashboard Tab**
   - Click "Dashboard" in navigation
   - ✅ Dashboard content displays
   - ✅ Tab is highlighted/active

2. **Upload Data Tab**
   - Click "Upload Data"
   - ✅ Upload interface displays
   - ✅ File input visible
   - ✅ Instructions visible

3. **Train Model Tab**
   - Click "Train Model"
   - ✅ Should be disabled (grayed out)
   - ✅ Shows warning: "Data Not Preprocessed"

4. **Detect Bias Tab**
   - Click "Detect Bias"
   - ✅ Should be disabled
   - ✅ Shows warning: "Model Not Trained"

5. **Evaluate Ethics Tab**
   - Click "Evaluate Ethics"
   - ✅ Should be disabled
   - ✅ Shows warning: "Bias Not Detected"

6. **Mitigate Bias Tab**
   - Click "Mitigate Bias"
   - ✅ Should be disabled
   - ✅ Shows warning: "Data Not Preprocessed"

7. **Generate Report Tab**
   - Click "Generate Report"
   - ✅ Should be disabled
   - ✅ Shows warning: "Ethics Not Evaluated"

### Test 2.3: Styling & Animations

**Check Visual Elements:**
1. ✅ Cards have shadow and rounded corners
2. ✅ Hover over cards - they lift slightly
3. ✅ Buttons have gradient backgrounds
4. ✅ Hover over buttons - they lift and darken
5. ✅ Smooth transitions on all interactions
6. ✅ Custom scrollbar with gradient (scroll down to see)
7. ✅ Progress bar has gradient fill

---

## Part 3: Functional Testing (Complete Workflow)

### Test 3.1: Data Upload

**Steps:**
1. Click "Upload Data" tab
2. Click "Choose File" or drag a CSV file
3. Select `backend/datasets/sample_student_performance.csv`
4. Click "Upload Dataset"

**Expected Results:**
- ✅ Loading spinner appears
- ✅ Success message: "Upload Summary"
- ✅ Shows: Filename, Rows, Columns
- ✅ Displays column names as badges
- ✅ Shows data preview table (first 5 rows)
- ✅ Preprocessing configuration section appears

### Test 3.2: Data Preprocessing

**Steps:**
1. In "Configure Preprocessing" section:
   - Select target column (e.g., "final_grade")
   - Click sensitive attribute buttons (e.g., "gender", "ethnicity")
   - Click categorical column buttons (e.g., "school", "address")
   - Adjust test size slider (default 20% is fine)
2. Click "Preprocess Data"

**Expected Results:**
- ✅ Loading spinner appears
- ✅ Success message: "Preprocessing Complete"
- ✅ Shows: Training samples, Testing samples, Features
- ✅ Message: "You can now proceed to Train Model"
- ✅ "Train Model" tab becomes enabled in navigation

### Test 3.3: Model Training

**Steps:**
1. Click "Train Model" tab
2. Select model type (try "Logistic Regression")
3. Click "Train Model"

**Expected Results:**
- ✅ Loading spinner with "Training Model..." message
- ✅ Success message: "Model Training Complete"
- ✅ Shows model type and path
- ✅ Performance metrics cards display:
  - Accuracy (%)
  - Precision (%)
  - Recall (%)
  - F1-Score (%)
- ✅ **Performance Visualization chart appears** (Doughnut chart)
- ✅ Chart shows 4 colored segments
- ✅ Legend displays below chart
- ✅ Message: "You can now proceed to Detect Bias"
- ✅ "Detect Bias" tab becomes enabled

**Chart Testing:**
- ✅ Hover over chart segments - tooltips appear
- ✅ Click legend items - segments toggle on/off
- ✅ Chart is responsive and centered

### Test 3.4: Bias Detection

**Steps:**
1. Click "Detect Bias" tab
2. Read the metrics explanation
3. Click "Detect Bias"

**Expected Results:**
- ✅ Loading spinner with "Detecting Bias..." message
- ✅ Card(s) appear for each sensitive attribute
- ✅ For each attribute, shows:
  - Average Bias percentage with color badge
  - Maximum Bias percentage
  - Metrics Passed (X/4)
  - Overall Fair status (✓ or ✗)
- ✅ Detailed metrics table displays:
  - Demographic Parity
  - Equal Opportunity
  - Disparate Impact
  - Equalized Odds
- ✅ Each metric shows bias % and status badge
- ✅ **Bias Visualization chart appears** (Bar chart)
- ✅ Chart shows 4 bars (one per metric)
- ✅ Bars are color-coded (green=fair, red=biased)
- ✅ Message: "Proceed to Evaluate Ethics"
- ✅ "Evaluate Ethics" tab becomes enabled

**Chart Testing:**
- ✅ Hover over bars - tooltips show exact percentages
- ✅ Chart title shows attribute name
- ✅ Y-axis shows percentage scale
- ✅ X-axis shows metric names

### Test 3.5: Ethics Evaluation

**Steps:**
1. Click "Evaluate Ethics" tab
2. Read the evaluation description
3. Click "Evaluate Ethics"

**Expected Results:**
- ✅ Loading spinner with "Evaluating..." message
- ✅ Risk Assessment Summary card displays:
  - Risk Level badge (🟢 Low / 🟡 Moderate / 🔴 High)
  - Ethical Score (0-100)
  - Max Bias percentage
  - Compliance Rate percentage
- ✅ Risk Classification alert with description
- ✅ Compliance Status card shows:
  - Status badge (COMPLIANT / CONDITIONALLY COMPLIANT / NON-COMPLIANT)
  - Deployment Approved (Yes/No)
  - Metrics summary
- ✅ Recommendations card with list of actions
- ✅ **Risk Assessment Visualization chart appears** (Radar chart)
- ✅ Chart shows 5 dimensions
- ✅ Filled area shows risk profile
- ✅ Next Steps card with numbered list
- ✅ Message: "Proceed to Generate Report"
- ✅ "Generate Report" tab becomes enabled

**Chart Testing:**
- ✅ Hover over chart points - tooltips appear
- ✅ Chart is centered and properly sized
- ✅ All 5 axes are labeled
- ✅ Values range from 0-100%

### Test 3.6: Bias Mitigation (Optional)

**Steps:**
1. Click "Mitigate Bias" tab
2. Select mitigation technique (e.g., "Data Resampling")
3. Select strategy (e.g., "Oversample Minority Groups")
4. Click "Apply Mitigation"

**Expected Results:**
- ✅ Loading spinner with "Applying Mitigation..." message
- ✅ Success message: "Mitigation Applied"
- ✅ Shows technique and strategy used
- ✅ Shows original size and new size
- ✅ Next steps instructions appear

### Test 3.7: Report Generation

**Steps:**
1. Click "Generate Report" tab
2. Review the report contents list
3. Click "Generate PDF Report"

**Expected Results:**
- ✅ Loading spinner with "Generating Report..." message
- ✅ Success message: "Report Generated Successfully"
- ✅ Shows report path
- ✅ Shows number of charts generated
- ✅ "Download PDF Report" button appears
- ✅ Generated charts list displays
- ✅ Report contents information shows

**Download Test:**
1. Click "Download PDF Report"
2. ✅ File download starts
3. ✅ PDF file downloads to your Downloads folder
4. ✅ Open PDF and verify it contains:
   - Title page
   - Executive summary
   - Risk assessment
   - Bias metrics
   - Charts/visualizations
   - Recommendations

---

## Part 4: Error Handling Testing

### Test 4.1: Backend Offline

**Steps:**
1. Stop the backend server (Ctrl+C in backend terminal)
2. Refresh the frontend page
3. Try to upload a file

**Expected Results:**
- ✅ Dashboard shows "API Server Offline" red alert
- ✅ Upload attempt shows error message
- ✅ Error is user-friendly (not technical stack trace)
- ✅ No application crash

### Test 4.2: Invalid File Upload

**Steps:**
1. Restart backend server
2. Try to upload a non-CSV file (e.g., .txt, .jpg)

**Expected Results:**
- ✅ Error message: "Please select a valid CSV file"
- ✅ File is not uploaded
- ✅ No application crash

### Test 4.3: Error Boundary

**Steps:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Type: `throw new Error("Test error")`
4. Press Enter

**Expected Results:**
- ✅ ErrorBoundary catches the error
- ✅ Shows error message with icon
- ✅ Displays "Reload Application" button
- ✅ Shows "Go Back" button
- ✅ Can click "Reload Application" to recover

---

## Part 5: Responsive Design Testing

### Test 5.1: Desktop View (1920x1080)

**Check:**
- ✅ All content fits properly
- ✅ Cards are in rows (3-4 per row)
- ✅ Charts are large and readable
- ✅ Navigation is horizontal
- ✅ No horizontal scrolling

### Test 5.2: Tablet View (768x1024)

**Steps:**
1. Press F12 to open DevTools
2. Click device toolbar icon (or Ctrl+Shift+M)
3. Select "iPad" or set to 768x1024

**Check:**
- ✅ Layout adjusts to tablet size
- ✅ Cards stack in 2 columns
- ✅ Charts resize appropriately
- ✅ Navigation collapses to hamburger menu
- ✅ All content is accessible

### Test 5.3: Mobile View (375x667)

**Steps:**
1. In DevTools, select "iPhone SE" or set to 375x667

**Check:**
- ✅ Layout adjusts to mobile size
- ✅ Cards stack in single column
- ✅ Charts are smaller but still readable
- ✅ Navigation is hamburger menu
- ✅ Buttons are touch-friendly
- ✅ Text is readable
- ✅ No horizontal scrolling

---

## Part 6: Browser Compatibility Testing

### Test 6.1: Chrome
- ✅ All features work
- ✅ Charts render correctly
- ✅ No console errors

### Test 6.2: Firefox
- ✅ All features work
- ✅ Charts render correctly
- ✅ No console errors

### Test 6.3: Safari (if available)
- ✅ All features work
- ✅ Charts render correctly
- ✅ No console errors

### Test 6.4: Edge
- ✅ All features work
- ✅ Charts render correctly
- ✅ No console errors

---

## Part 7: Performance Testing

### Test 7.1: Load Time

**Check:**
1. Open DevTools Network tab
2. Refresh page (Ctrl+R)
3. Check "Load" time at bottom

**Expected:**
- ✅ Initial load < 3 seconds
- ✅ No failed requests
- ✅ All resources load successfully

### Test 7.2: Chart Rendering

**Check:**
1. Navigate to Model Training (after training)
2. Observe chart rendering time

**Expected:**
- ✅ Chart appears within 1 second
- ✅ No flickering or layout shifts
- ✅ Smooth animations

---

## Testing Checklist Summary

### ✅ Setup (3 tests)
- [ ] Dependencies install
- [ ] Backend starts
- [ ] Frontend starts

### ✅ Visual & UI (3 tests)
- [ ] Initial page load
- [ ] Navigation
- [ ] Styling & animations

### ✅ Functional Workflow (7 tests)
- [ ] Data upload
- [ ] Data preprocessing
- [ ] Model training + chart
- [ ] Bias detection + chart
- [ ] Ethics evaluation + chart
- [ ] Bias mitigation
- [ ] Report generation

### ✅ Error Handling (3 tests)
- [ ] Backend offline
- [ ] Invalid file
- [ ] Error boundary

### ✅ Responsive Design (3 tests)
- [ ] Desktop view
- [ ] Tablet view
- [ ] Mobile view

### ✅ Browser Compatibility (4 tests)
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### ✅ Performance (2 tests)
- [ ] Load time
- [ ] Chart rendering

---

## Reporting Issues

If you find any issues, please report them with:

1. **Issue Description:** What went wrong?
2. **Steps to Reproduce:** How to recreate the issue?
3. **Expected Behavior:** What should happen?
4. **Actual Behavior:** What actually happened?
5. **Screenshots:** If applicable
6. **Browser/OS:** Which browser and operating system?
7. **Console Errors:** Any errors in browser console?

---

## Success Criteria

The frontend is considered fully functional if:

- ✅ All 25 tests pass
- ✅ No critical errors
- ✅ Charts render correctly
- ✅ Complete workflow works end-to-end
- ✅ Responsive on all screen sizes
- ✅ Works in all major browsers

---

**Good luck with testing! 🚀**

If you encounter any issues, report them and I'll help fix them immediately.

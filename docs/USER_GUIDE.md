# User Guide - AI Ethics & Bias Detection System

## 📚 Table of Contents

1. [Introduction](#introduction)
2. [Installation](#installation)
3. [Getting Started](#getting-started)
4. [Using the System](#using-the-system)
5. [Understanding Results](#understanding-results)
6. [Best Practices](#best-practices)
7. [Troubleshooting](#troubleshooting)

---

## Introduction

The AI Ethics & Bias Detection System is designed to help identify, analyze, and mitigate bias in machine learning models. This guide will walk you through using the system effectively.

### What This System Does

- ✅ Detects bias in ML model predictions
- ✅ Calculates fairness metrics
- ✅ Evaluates ethical risks
- ✅ Suggests mitigation strategies
- ✅ Generates compliance reports

---

## Installation

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- 4GB RAM minimum
- 1GB free disk space

### Step 1: Clone or Download the Project

```bash
cd ai-ethics-bias-detection
```

### Step 2: Set Up Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### Step 3: Verify Installation

```bash
# Run the Flask server
python app.py
```

You should see:
```
🚀 AI ETHICS & BIAS DETECTION SYSTEM
Starting Flask API server...
API Documentation: http://localhost:5000/
```

---

## Getting Started

### Sample Datasets

The system includes three sample datasets:

1. **Student Performance** (`sample_student_performance.csv`)
   - Use case: Education admission bias
   - Sensitive attributes: gender, region, family_income

2. **Hiring Data** (`sample_hiring_data.csv`)
   - Use case: Recruitment bias
   - Sensitive attributes: gender, ethnicity, age

3. **Loan Approval** (`sample_loan_data.csv`)
   - Use case: Financial services bias
   - Sensitive attributes: gender, age, marital_status

### Quick Start Example

Let's analyze the student performance dataset:

#### Step 1: Start the Server

```bash
cd backend
python app.py
```

#### Step 2: Upload Dataset

Using curl:
```bash
curl -X POST -F "file=@datasets/sample_student_performance.csv" \
  http://localhost:5000/api/upload
```

Or use Postman/Insomnia with the file upload feature.

#### Step 3: Preprocess Data

```bash
curl -X POST http://localhost:5000/api/preprocess \
  -H "Content-Type: application/json" \
  -d '{
    "filepath": "uploads/sample_student_performance.csv",
    "target_column": "admitted",
    "sensitive_columns": ["gender", "region"],
    "categorical_columns": ["gender", "region", "family_income", "extracurricular"]
  }'
```

#### Step 4: Train Model

```bash
curl -X POST http://localhost:5000/api/train \
  -H "Content-Type: application/json" \
  -d '{
    "model_type": "logistic"
  }'
```

#### Step 5: Detect Bias

```bash
curl -X POST http://localhost:5000/api/detect-bias \
  -H "Content-Type: application/json" \
  -d '{
    "sensitive_attributes": ["gender", "region"]
  }'
```

#### Step 6: Evaluate Ethics

```bash
curl -X POST http://localhost:5000/api/evaluate-ethics
```

#### Step 7: Generate Report

```bash
curl -X POST http://localhost:5000/api/generate-report
```

---

## Using the System

### 1. Data Preparation

#### Required Format
- CSV file format
- One row per sample
- Column headers required
- Target variable (what you're predicting)
- Sensitive attributes (gender, age, etc.)

#### Example Structure:
```csv
age,gender,income,credit_score,approved
35,M,75000,720,1
28,F,45000,650,0
```

### 2. Choosing Sensitive Attributes

Sensitive attributes are characteristics that should not influence decisions:

**Common Examples:**
- Gender (M/F)
- Age groups
- Ethnicity/Race
- Geographic region
- Socioeconomic status

**Important:** Choose attributes relevant to your use case and regulatory requirements.

### 3. Model Selection

The system supports three model types:

#### Logistic Regression
- **Best for:** Binary classification, interpretability
- **Speed:** Fast
- **Use when:** You need explainable results

#### Decision Tree
- **Best for:** Non-linear relationships, feature importance
- **Speed:** Medium
- **Use when:** You want to understand decision rules

#### Random Forest
- **Best for:** High accuracy, robust predictions
- **Speed:** Slower
- **Use when:** Accuracy is priority over speed

### 4. Interpreting Bias Metrics

#### Demographic Parity
- **What it measures:** Equal positive prediction rates across groups
- **Fair when:** Difference < 10%
- **Example:** 80% of Group A approved vs 75% of Group B = 5% bias ✓

#### Equal Opportunity
- **What it measures:** Equal true positive rates
- **Fair when:** Difference < 10%
- **Example:** Among qualified candidates, equal approval rates

#### Disparate Impact
- **What it measures:** Ratio of positive outcomes
- **Fair when:** 0.8 ≤ ratio ≤ 1.25
- **Example:** Ratio of 0.75 indicates bias ✗

#### Equalized Odds
- **What it measures:** Equal TPR and FPR across groups
- **Fair when:** Both differences < 10%
- **Example:** Balanced error rates across groups

---

## Understanding Results

### Risk Levels

#### 🟢 Low Risk (< 5% bias)
- **Status:** Compliant
- **Action:** Continue monitoring
- **Deployment:** Approved

#### 🟡 Moderate Risk (5-15% bias)
- **Status:** Conditionally compliant
- **Action:** Apply mitigation, re-evaluate
- **Deployment:** Conditional approval

#### 🔴 High Risk (> 15% bias)
- **Status:** Non-compliant
- **Action:** Immediate mitigation required
- **Deployment:** Not approved

### Ethical Score

The ethical score (0-100) indicates overall fairness:

- **90-100:** Excellent fairness
- **75-89:** Good fairness
- **60-74:** Acceptable with monitoring
- **Below 60:** Significant concerns

### Compliance Status

- **COMPLIANT:** Safe to deploy
- **CONDITIONALLY COMPLIANT:** Deploy with monitoring
- **NON-COMPLIANT:** Do not deploy

---

## Best Practices

### 1. Data Quality

✅ **Do:**
- Use representative datasets
- Include sufficient samples per group
- Verify data accuracy
- Document data sources

❌ **Don't:**
- Use biased historical data without adjustment
- Ignore missing values
- Use too small sample sizes

### 2. Model Selection

✅ **Do:**
- Start with simpler models (Logistic Regression)
- Compare multiple models
- Consider interpretability needs
- Document model choices

❌ **Don't:**
- Use complex models without justification
- Ignore model performance metrics
- Skip validation steps

### 3. Bias Detection

✅ **Do:**
- Test multiple sensitive attributes
- Use all fairness metrics
- Document findings
- Re-test after changes

❌ **Don't:**
- Test only one metric
- Ignore moderate bias
- Skip documentation
- Deploy without testing

### 4. Mitigation

✅ **Do:**
- Apply appropriate techniques
- Re-evaluate after mitigation
- Document all changes
- Test on new data

❌ **Don't:**
- Apply random mitigation
- Skip re-evaluation
- Over-correct (create reverse bias)
- Ignore trade-offs

---

## Troubleshooting

### Common Issues

#### Issue: "No file provided" error
**Solution:** Ensure you're sending the file with the correct field name `file` in the form data.

#### Issue: "Missing required parameters" error
**Solution:** Check that all required fields are included in your request body.

#### Issue: Model training fails
**Solution:** 
- Verify data preprocessing completed successfully
- Check for sufficient data samples
- Ensure target variable is binary (0/1)

#### Issue: Bias detection returns errors
**Solution:**
- Ensure model is trained first
- Verify sensitive attributes exist in dataset
- Check that predictions were generated

#### Issue: Report generation fails
**Solution:**
- Complete all previous steps (train, detect, evaluate)
- Ensure reports directory has write permissions
- Check disk space availability

### Getting Help

If you encounter issues:

1. Check the error message and traceback
2. Review the API documentation
3. Verify all prerequisites are met
4. Check the console logs
5. Ensure all dependencies are installed

---

## Advanced Usage

### Custom Datasets

To use your own dataset:

1. Format as CSV with headers
2. Identify target variable
3. Mark sensitive attributes
4. List categorical columns
5. Upload and follow standard workflow

### Batch Processing

For multiple datasets:

```python
datasets = ['data1.csv', 'data2.csv', 'data3.csv']

for dataset in datasets:
    # Upload
    # Preprocess
    # Train
    # Detect
    # Evaluate
    # Generate report
    # Reset session
```

### Integration

The API can be integrated with:
- Web applications
- Data pipelines
- CI/CD workflows
- Monitoring systems

---

## Appendix

### Glossary

- **Bias:** Systematic unfairness in predictions
- **Fairness Metric:** Quantitative measure of bias
- **Sensitive Attribute:** Protected characteristic
- **Mitigation:** Technique to reduce bias
- **Compliance:** Meeting ethical standards

### References

- [Fairness in Machine Learning](https://fairmlbook.org/)
- [AI Ethics Guidelines](https://www.unesco.org/en/artificial-intelligence/recommendation-ethics)
- [Bias in AI Systems](https://arxiv.org/abs/1908.09635)

---

## Support

For questions or issues:
- Review this guide
- Check API documentation
- Consult technical documentation
- Contact project maintainers

---

**Last Updated:** January 2024  
**Version:** 1.0.0

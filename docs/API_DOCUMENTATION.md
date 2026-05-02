# API Documentation

## AI Ethics & Bias Detection System - REST API

Base URL: `http://localhost:5000`

---

## Endpoints

### 1. Health Check

**GET** `/api/health`

Check if the API is running.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00"
}
```

---

### 2. Upload Dataset

**POST** `/api/upload`

Upload a CSV dataset for analysis.

**Request:**
- Content-Type: `multipart/form-data`
- Body: `file` (CSV file)

**Response:**
```json
{
  "message": "Dataset uploaded successfully",
  "filename": "data.csv",
  "filepath": "uploads/data.csv",
  "rows": 1000,
  "columns": 10,
  "column_names": ["age", "gender", "income", "approved"],
  "preview": [...]
}
```

---

### 3. Preprocess Data

**POST** `/api/preprocess`

Preprocess the uploaded dataset.

**Request Body:**
```json
{
  "filepath": "uploads/data.csv",
  "target_column": "approved",
  "sensitive_columns": ["gender", "age"],
  "categorical_columns": ["gender", "marital_status"],
  "test_size": 0.2
}
```

**Response:**
```json
{
  "message": "Data preprocessed successfully",
  "train_samples": 800,
  "test_samples": 200,
  "features": ["age", "income", "credit_score"],
  "sensitive_attributes": ["gender", "age"]
}
```

---

### 4. Train Model

**POST** `/api/train`

Train a machine learning model.

**Request Body:**
```json
{
  "model_type": "logistic",
  "params": {
    "max_iter": 1000
  }
}
```

**Model Types:**
- `logistic` - Logistic Regression
- `decision_tree` - Decision Tree
- `random_forest` - Random Forest

**Response:**
```json
{
  "message": "Model trained successfully",
  "model_type": "Logistic Regression",
  "metrics": {
    "accuracy": 0.85,
    "precision": 0.83,
    "recall": 0.87,
    "f1_score": 0.85
  },
  "model_path": "models/model_20240115_103000.pkl"
}
```

---

### 5. Make Predictions

**POST** `/api/predict`

Make predictions on new data.

**Request Body:**
```json
{
  "features": {
    "age": 35,
    "income": 75000,
    "credit_score": 720
  }
}
```

**Response:**
```json
{
  "prediction": 1,
  "probability": [0.25, 0.75]
}
```

---

### 6. Detect Bias

**POST** `/api/detect-bias`

Detect bias in model predictions.

**Request Body:**
```json
{
  "sensitive_attributes": ["gender", "age"]
}
```

**Response:**
```json
{
  "message": "Bias detection completed",
  "bias_metrics": {
    "gender": {
      "demographic_parity": {
        "bias_percentage": 12.5,
        "is_fair": false
      },
      "equal_opportunity": {
        "bias_percentage": 8.3,
        "is_fair": true
      },
      "disparate_impact": {
        "bias_percentage": 15.2,
        "is_fair": false
      },
      "equalized_odds": {
        "bias_percentage": 10.1,
        "is_fair": false
      }
    }
  }
}
```

---

### 7. Evaluate Ethics

**POST** `/api/evaluate-ethics`

Evaluate ethical risks based on bias metrics.

**Response:**
```json
{
  "message": "Ethical evaluation completed",
  "ethical_report": {
    "risk_assessment": {
      "risk_level": "Moderate",
      "ethical_score": 84.8,
      "max_bias_percentage": 15.2,
      "compliance_rate": 75.0
    },
    "compliance_status": {
      "status": "CONDITIONALLY COMPLIANT",
      "deployment_approved": false
    }
  }
}
```

---

### 8. Mitigate Bias

**POST** `/api/mitigate-bias`

Apply bias mitigation techniques.

**Request Body:**
```json
{
  "technique": "resample",
  "sensitive_attribute": "gender",
  "params": {
    "strategy": "oversample"
  }
}
```

**Techniques:**
- `resample` - Data resampling (oversample/undersample)
- `reweight` - Sample reweighting
- `mask` - Feature masking

**Response:**
```json
{
  "message": "Bias mitigation applied successfully",
  "result": {
    "technique": "Data Resampling",
    "strategy": "oversample",
    "original_size": 800,
    "new_size": 1000
  }
}
```

---

### 9. Generate Report

**POST** `/api/generate-report`

Generate PDF compliance report.

**Response:**
```json
{
  "message": "Report generated successfully",
  "report_path": "reports/ethical_report_20240115_103000.pdf",
  "charts": ["reports/charts/bias_comparison.png"]
}
```

---

### 10. Download Report

**GET** `/api/download-report/<filename>`

Download generated PDF report.

**Response:**
- PDF file download

---

### 11. Session Status

**GET** `/api/session-status`

Get current session status.

**Response:**
```json
{
  "data_loaded": true,
  "model_trained": true,
  "bias_detected": true,
  "ethics_evaluated": true
}
```

---

### 12. Reset Session

**POST** `/api/reset-session`

Reset all session data.

**Response:**
```json
{
  "message": "Session reset successfully"
}
```

---

## Workflow Example

### Complete Analysis Workflow

```bash
# 1. Upload dataset
curl -X POST -F "file=@data.csv" http://localhost:5000/api/upload

# 2. Preprocess data
curl -X POST http://localhost:5000/api/preprocess \
  -H "Content-Type: application/json" \
  -d '{
    "filepath": "uploads/data.csv",
    "target_column": "approved",
    "sensitive_columns": ["gender", "age"],
    "categorical_columns": ["gender"]
  }'

# 3. Train model
curl -X POST http://localhost:5000/api/train \
  -H "Content-Type: application/json" \
  -d '{
    "model_type": "logistic"
  }'

# 4. Detect bias
curl -X POST http://localhost:5000/api/detect-bias \
  -H "Content-Type: application/json" \
  -d '{
    "sensitive_attributes": ["gender", "age"]
  }'

# 5. Evaluate ethics
curl -X POST http://localhost:5000/api/evaluate-ethics

# 6. Generate report
curl -X POST http://localhost:5000/api/generate-report

# 7. Download report
curl -O http://localhost:5000/api/download-report/ethical_report_20240115_103000.pdf
```

---

## Error Handling

All endpoints return appropriate HTTP status codes:

- `200` - Success
- `400` - Bad Request (missing parameters, invalid data)
- `404` - Not Found
- `500` - Internal Server Error

**Error Response Format:**
```json
{
  "error": "Error message",
  "traceback": "Detailed error trace (in debug mode)"
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. For production use, consider implementing rate limiting.

---

## Authentication

Currently no authentication is required. For production use, implement proper authentication and authorization.

---

## CORS

CORS is enabled for all origins. Configure appropriately for production use.

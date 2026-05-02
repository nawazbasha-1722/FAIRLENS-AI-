# AI Ethics & Bias Detection System - Frontend

## React.js Dashboard Application

### 🎯 Overview

This is the frontend dashboard for the AI Ethics & Bias Detection System. It provides an intuitive web interface for:
- Uploading datasets
- Training ML models
- Detecting bias
- Evaluating ethics
- Generating reports

### 📦 Installation

```bash
cd frontend
npm install
```

### 🚀 Running the Application

```bash
npm start
```

The application will open at `http://localhost:3000`

**Important:** Ensure the backend Flask API is running on `http://localhost:5000` before starting the frontend.

### 🏗️ Project Structure

```
frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # React components
│   │   ├── Dashboard.js        # Main dashboard (✅ Created)
│   │   ├── DataUpload.js       # Data upload & preprocessing (✅ Created)
│   │   ├── ModelTraining.js    # Model training interface
│   │   ├── BiasDetection.js    # Bias detection results
│   │   ├── EthicsEvaluation.js # Ethics evaluation display
│   │   ├── BiasMitigation.js   # Bias mitigation tools
│   │   └── ReportGeneration.js # Report generation
│   ├── services/
│   │   └── api.js              # API service layer (✅ Created)
│   ├── App.js                  # Main app component (✅ Created)
│   ├── App.css                 # App styles (✅ Created)
│   ├── index.js                # Entry point (✅ Created)
│   └── index.css               # Global styles (✅ Created)
├── package.json                # Dependencies (✅ Created)
└── README.md                   # This file
```

### ✅ Components Created

1. **Dashboard.js** - Main dashboard with workflow progress
2. **DataUpload.js** - File upload and preprocessing configuration
3. **App.js** - Main application with navigation
4. **api.js** - Complete API service layer

### 📝 Remaining Components (Templates Provided Below)

The following components follow the same pattern as DataUpload.js:

#### ModelTraining.js
- Select model type (Logistic Regression, Decision Tree, Random Forest)
- Configure model parameters
- Train model and display metrics
- Show accuracy, precision, recall, F1-score

#### BiasDetection.js
- Display bias metrics for each sensitive attribute
- Show Demographic Parity, Equal Opportunity, Disparate Impact, Equalized Odds
- Visualize bias percentages with charts
- Color-coded fairness indicators

#### EthicsEvaluation.js
- Display risk level (Low/Moderate/High)
- Show ethical score (0-100)
- List recommendations
- Display compliance status

#### BiasMitigation.js
- Select mitigation technique (Resample, Reweight, Mask, Threshold)
- Configure mitigation parameters
- Apply mitigation and show results
- Compare before/after metrics

#### ReportGeneration.js
- Generate PDF compliance report
- Display report summary
- Download report button
- Show generated charts

### 🎨 Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Live API status checking
- **Progress Tracking**: Visual workflow progress bar
- **Error Handling**: User-friendly error messages
- **Loading States**: Spinners for async operations
- **Bootstrap UI**: Professional, modern interface
- **Chart.js Integration**: Interactive data visualizations

### 🔧 Technologies Used

- **React 18.2.0**: UI framework
- **React Bootstrap 2.9.0**: UI components
- **Axios 1.6.0**: HTTP client
- **Chart.js 4.4.0**: Data visualization
- **React Router 6.20.0**: Navigation

### 📊 API Integration

All API calls are handled through `src/services/api.js`:

```javascript
import apiService from './services/api';

// Example usage
const result = await apiService.uploadDataset(file);
if (result.success) {
  console.log(result.data);
}
```

### 🎯 Component Template

Each component follows this structure:

```javascript
import React, { useState } from 'react';
import { Card, Button, Alert } from 'react-bootstrap';
import apiService from '../services/api';

const ComponentName = ({ sessionData, updateSession }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleAction = async () => {
    setLoading(true);
    setError(null);
    
    const response = await apiService.someMethod();
    
    if (response.success) {
      setResult(response.data);
      updateSession({ someFlag: true });
    } else {
      setError(response.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="component-name fade-in">
      <h2>Component Title</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {/* Component content */}
    </div>
  );
};

export default ComponentName;
```

### 🚀 Quick Start Guide

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Backend API**
   ```bash
   cd ../backend
   python app.py
   ```

3. **Start Frontend**
   ```bash
   npm start
   ```

4. **Access Application**
   - Open browser to `http://localhost:3000`
   - Ensure backend is running on `http://localhost:5000`

### 📱 Screenshots

The application includes:
- Modern gradient-based design
- Intuitive navigation
- Step-by-step workflow
- Real-time progress tracking
- Professional data visualizations

### 🔐 Security Notes

- CORS is enabled for localhost development
- For production, configure proper CORS settings
- Add authentication if needed
- Validate all user inputs

### 🐛 Troubleshooting

**Issue: Cannot connect to API**
- Ensure backend is running on port 5000
- Check CORS settings
- Verify API_BASE_URL in api.js

**Issue: npm install fails**
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and package-lock.json
- Run `npm install` again

**Issue: Port 3000 already in use**
- Kill process on port 3000
- Or set PORT environment variable: `PORT=3001 npm start`

### 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [React Bootstrap](https://react-bootstrap.github.io/)
- [Chart.js](https://www.chartjs.org/)
- [Axios](https://axios-http.com/)

### 🎓 For IDP Submission

The frontend demonstrates:
- Modern web development skills
- API integration
- State management
- Responsive design
- User experience design
- Professional UI/UX

### ✨ Future Enhancements

- [ ] Add user authentication
- [ ] Implement data caching
- [ ] Add more chart types
- [ ] Export data to Excel
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Real-time notifications
- [ ] Advanced filtering

---

**Status**: Core structure complete, ready for component implementation
**Version**: 1.0.0
**Last Updated**: January 2024

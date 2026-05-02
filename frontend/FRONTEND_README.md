# AI Ethics & Bias Detection System - Frontend

A modern React-based web interface for the AI Ethics & Bias Detection System. This frontend provides an intuitive user experience for detecting and mitigating bias in machine learning models.

## 🚀 Features

- **Interactive Dashboard** - Real-time workflow progress tracking
- **Data Upload & Preprocessing** - Easy CSV file upload with configuration
- **Model Training** - Train ML models with visual performance metrics
- **Bias Detection** - Comprehensive fairness analysis with charts
- **Ethics Evaluation** - Risk assessment and compliance reporting
- **Bias Mitigation** - Apply various mitigation techniques
- **Report Generation** - Generate and download PDF compliance reports
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Error Handling** - Robust error boundaries and user feedback
- **Data Visualization** - Interactive charts using Chart.js

## 📋 Prerequisites

Before running the frontend, ensure you have:

- Node.js (v14 or higher)
- npm (v6 or higher)
- Backend API running on `http://localhost:5000`

## 🛠️ Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Verify all dependencies are installed:
```bash
npm list
```

## 🎯 Available Scripts

### `npm start`

Runs the app in development mode.
- Open [http://localhost:3000](http://localhost:3000) to view it in your browser
- The page will reload when you make changes
- You may also see any lint errors in the console

### `npm run build`

Builds the app for production to the `build` folder.
- Correctly bundles React in production mode
- Optimizes the build for the best performance
- The build is minified and filenames include hashes
- Your app is ready to be deployed!

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## 📁 Project Structure

```
frontend/
├── public/
│   ├── index.html          # HTML template
│   ├── manifest.json       # PWA manifest
│   └── favicon.ico         # App icon
├── src/
│   ├── components/         # React components
│   │   ├── Dashboard.js
│   │   ├── DataUpload.js
│   │   ├── ModelTraining.js
│   │   ├── BiasDetection.js
│   │   ├── EthicsEvaluation.js
│   │   ├── BiasMitigation.js
│   │   ├── ReportGeneration.js
│   │   ├── ErrorBoundary.js
│   │   ├── LoadingSpinner.js
│   │   └── charts/         # Chart components
│   │       ├── BiasChart.js
│   │       ├── PerformanceChart.js
│   │       └── RiskChart.js
│   ├── services/
│   │   └── api.js          # API service layer
│   ├── App.js              # Main app component
│   ├── App.css             # App styles
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies
└── README.md              # This file
```

## 🎨 Components Overview

### Dashboard
- Displays workflow progress
- Shows API connection status
- Provides system information
- Guides users through the process

### DataUpload
- CSV file upload
- Data preprocessing configuration
- Column selection for target and sensitive attributes
- Data preview

### ModelTraining
- Model type selection (Logistic Regression, Decision Tree, Random Forest)
- Training progress indicator
- Performance metrics display
- Interactive performance charts

### BiasDetection
- Fairness metrics calculation
- Bias visualization with charts
- Detailed metrics table
- Group-wise analysis

### EthicsEvaluation
- Risk assessment
- Ethical score calculation
- Compliance status
- Risk visualization with radar charts
- Recommendations

### BiasMitigation
- Multiple mitigation techniques
- Resampling strategies
- Real-time feedback
- Before/after comparison

### ReportGeneration
- PDF report generation
- Report download
- Comprehensive compliance documentation

## 🔌 API Integration

The frontend communicates with the backend API through the `api.js` service layer:

```javascript
import apiService from './services/api';

// Example usage
const result = await apiService.uploadDataset(file);
if (result.success) {
  // Handle success
} else {
  // Handle error
}
```

### Available API Methods

- `healthCheck()` - Check API status
- `uploadDataset(file)` - Upload CSV file
- `preprocessData(config)` - Preprocess data
- `trainModel(config)` - Train ML model
- `predict(features)` - Make predictions
- `detectBias(attributes)` - Detect bias
- `evaluateEthics()` - Evaluate ethics
- `mitigateBias(config)` - Apply mitigation
- `generateReport()` - Generate PDF report
- `downloadReport(filename)` - Download report
- `getSessionStatus()` - Get session status
- `resetSession()` - Reset session

## 📊 Data Visualization

The frontend uses Chart.js for interactive visualizations:

- **Bar Charts** - Bias metrics comparison
- **Doughnut Charts** - Model performance metrics
- **Radar Charts** - Risk assessment overview

## 🎨 Styling

The application uses:
- **Bootstrap 5** - UI components and layout
- **Bootstrap Icons** - Icon library
- **Custom CSS** - Additional styling and animations
- **Google Fonts (Inter)** - Typography

## 🔧 Configuration

### API Base URL

The API base URL is configured in `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000';
```

Change this if your backend runs on a different port or host.

### Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_VERSION=1.0.0
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Deploy to Static Hosting

The build folder can be deployed to:
- **Netlify** - Drag and drop the build folder
- **Vercel** - Connect your Git repository
- **GitHub Pages** - Use `gh-pages` package
- **AWS S3** - Upload to S3 bucket with static hosting

### Example: Deploy to Netlify

```bash
npm run build
# Drag the build folder to Netlify
```

## 🐛 Troubleshooting

### Port Already in Use

If port 3000 is already in use:
```bash
PORT=3001 npm start
```

### API Connection Issues

1. Ensure backend is running on `http://localhost:5000`
2. Check CORS configuration in backend
3. Verify API endpoints are accessible

### Build Errors

Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is part of an Interdisciplinary Project (IDP) for academic purposes.

## 👥 Authors

AI Ethics Team - IDP 2024

## 🙏 Acknowledgments

- React team for the amazing framework
- Bootstrap team for the UI components
- Chart.js team for visualization library
- All contributors and testers

## 📞 Support

For issues and questions:
- Check the main project README
- Review API documentation
- Contact the development team

---

**Happy Coding! 🚀**

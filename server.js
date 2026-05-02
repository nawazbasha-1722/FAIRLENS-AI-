const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const axios = require('axios');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Configure multer for file uploads
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['text/csv', 'application/vnd.ms-excel', 'application/csv'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only CSV files are allowed'));
    }
  }
});

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bias-detection', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Models
const analysisSchema = new mongoose.Schema({
  userId: String,
  filename: String,
  uploadedAt: { type: Date, default: Date.now },
  fileSize: Number,
  rows: Number,
  columns: Number,
  sensitiveAttribute: String,
  biasMetrics: Object,
  fairnessScore: Number,
  riskLevel: String,
  status: { type: String, default: 'pending' },
});

const Analysis = mongoose.model('Analysis', analysisSchema);

// Routes

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    message: 'Backend server is running'
  });
});

// Upload and Process Dataset
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No file uploaded' });
    }

    const sensitiveAttribute = req.body.sensitive_attribute || 'gender';
    const filePath = req.file.path;

    // Send to Flask ML service for analysis
    const formData = new FormData();
    formData.append('file', fs.createReadStream(filePath));
    formData.append('sensitive_attribute', sensitiveAttribute);

    const flaskResponse = await axios.post(
      `${process.env.FLASK_API_URL || 'http://localhost:5000'}/api/analyze`,
      formData,
      { headers: formData.getHeaders() }
    );

    if (flaskResponse.data.success) {
      // Save to MongoDB
      const analysis = new Analysis({
        userId: req.headers['user-id'] || 'anonymous',
        filename: req.file.originalname,
        fileSize: req.file.size,
        sensitiveAttribute: sensitiveAttribute,
        rows: flaskResponse.data.data.rows,
        columns: flaskResponse.data.data.columns,
        biasMetrics: flaskResponse.data.data.bias_metrics,
        fairnessScore: flaskResponse.data.data.fairness_score,
        riskLevel: flaskResponse.data.data.risk_level,
        status: 'completed'
      });

      await analysis.save();

      res.json({
        success: true,
        data: {
          rows: flaskResponse.data.data.rows,
          columns: flaskResponse.data.data.columns,
          biasMetrics: flaskResponse.data.data.bias_metrics,
          fairnessScore: flaskResponse.data.data.fairness_score,
          riskLevel: flaskResponse.data.data.risk_level,
          analysisId: analysis._id
        }
      });
    } else {
      throw new Error(flaskResponse.data.error);
    }
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Upload failed'
    });
  }
});

// Get Analysis History
app.get('/api/analyses', async (req, res) => {
  try {
    const userId = req.headers['user-id'] || 'anonymous';
    const analyses = await Analysis.find({ userId }).sort({ uploadedAt: -1 });
    res.json({ success: true, data: analyses });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get Analysis Details
app.get('/api/analyses/:id', async (req, res) => {
  try {
    const analysis = await Analysis.findById(req.params.id);
    if (!analysis) {
      return res.status(404).json({ success: false, error: 'Analysis not found' });
    }
    res.json({ success: true, data: analysis });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Proxy requests to Flask API
app.post('/api/train-model', async (req, res) => {
  try {
    const response = await axios.post(
      `${process.env.FLASK_API_URL || 'http://localhost:5000'}/api/train-model`,
      req.body
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/detect-bias', async (req, res) => {
  try {
    const response = await axios.post(
      `${process.env.FLASK_API_URL || 'http://localhost:5000'}/api/detect-bias`,
      req.body
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post('/api/generate-report', async (req, res) => {
  try {
    const response = await axios.post(
      `${process.env.FLASK_API_URL || 'http://localhost:5000'}/api/generate-report`,
      req.body,
      { responseType: 'arraybuffer' }
    );
    res.setHeader('Content-Type', 'application/pdf');
    res.send(response.data);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    error: err.message || 'Internal server error'
  });
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Express server running on port ${PORT}`);
  console.log(`📊 API: http://localhost:${PORT}/api`);
});

module.exports = app;

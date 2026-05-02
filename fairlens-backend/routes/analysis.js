const express = require('express');
const router = express.Router();
const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');
const auth = require('../middleware/authMiddleware');
const Report = require('../models/Report');

const FLASK_URL = process.env.FLASK_URL || 'http://127.0.0.1:5000';

router.post('/', auth, async (req, res) => {
  try {
    const { filePath, targetColumn, sensitiveAttribute, modelsToTrain } = req.body;

    if (!filePath || !targetColumn || !sensitiveAttribute) {
      return res.status(400).json({ message: 'Missing required parameters' });
    }

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'Dataset file not found' });
    }

    const form = new FormData();
    form.append('dataset', fs.createReadStream(filePath));
    form.append('targetColumn', targetColumn);
    form.append('sensitiveAttribute', sensitiveAttribute);
    if (modelsToTrain) {
      form.append('modelsToTrain', JSON.stringify(modelsToTrain));
    }

    // Call Flask Microservice
    const flaskResponse = await axios.post(`${FLASK_URL}/analyze`, form, {
      headers: {
        ...form.getHeaders()
      }
    });

    const analysisResult = flaskResponse.data;

    // Save report to MongoDB
    const report = new Report({
      userId: req.user.userId,
      datasetName: filePath.split('/').pop().split('\\').pop(),
      targetColumn,
      sensitiveAttribute,
      metrics: {
        accuracy: analysisResult.metrics.accuracy,
        statisticalParityDifference: analysisResult.metrics.statisticalParityDifference,
        equalOpportunityDifference: analysisResult.metrics.equalOpportunityDifference,
        disparateImpact: analysisResult.metrics.disparateImpact
      },
      riskLevel: analysisResult.riskLevel,
      insights: analysisResult.insights
    });

    await report.save();

    res.json({
      message: 'Analysis complete',
      reportId: report._id,
      results: analysisResult
    });

  } catch (error) {
    console.error('Error during analysis:', error.message);
    res.status(500).json({ 
      message: 'Error analyzing dataset', 
      error: error.response?.data || error.message 
    });
  }
});

// Get reports for user
router.get('/reports', auth, async (req, res) => {
  try {
    const reports = await Report.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching reports' });
  }
});

module.exports = router;

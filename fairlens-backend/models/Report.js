const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  datasetName: { type: String, required: true },
  targetColumn: { type: String, required: true },
  sensitiveAttribute: { type: String, required: true },
  metrics: {
    accuracy: Number,
    statisticalParityDifference: Number,
    equalOpportunityDifference: Number,
    disparateImpact: Number
  },
  riskLevel: { type: String, enum: ['Low', 'Medium', 'High'] },
  mitigationApplied: { type: Boolean, default: false },
  insights: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', reportSchema);

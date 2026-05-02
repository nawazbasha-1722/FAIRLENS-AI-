import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, Brain, AlertCircle, Server } from 'lucide-react';
import { Card, MetricTile, Badge, ProgressBar, Alert, Spinner } from './UIComponents';

const Dashboard = ({ sessionData }) => {
  const [biasMetrics, setBiasMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    // Check API status
    fetch('http://localhost:5000/')
      .then(res => {
        setApiStatus('online');
      })
      .catch(() => {
        setApiStatus('offline');
      });

    // Simulate fetching dashboard data
    setTimeout(() => {
      setBiasMetrics({
        biasScore: 45,
        fairnessRating: 3.8,
        accuracyScore: 92,
        riskLevel: 'Moderate',
        demographicParity: 0.72,
        equalOpportunity: 0.68,
        disparateImpact: 0.85,
        modelsAnalyzed: 3,
        datasetsProcessed: 8,
      });
      setLoading(false);
    }, 1500);
  }, []);

  const biasDistribution = [
    { name: 'Fair', value: 55, fill: '#2ED573' },
    { name: 'Moderate', value: 30, fill: '#FFD93D' },
    { name: 'Biased', value: 15, fill: '#FF4757' },
  ];

  const fairnessMetrics = [
    { name: 'Demographic Parity', value: 72 },
    { name: 'Equal Opportunity', value: 68 },
    { name: 'Predictive Parity', value: 76 },
    { name: 'Calibration', value: 81 },
  ];

  const trendData = [
    { month: 'Jan', bias: 65, fairness: 45 },
    { month: 'Feb', bias: 58, fairness: 52 },
    { month: 'Mar', bias: 50, fairness: 60 },
    { month: 'Apr', bias: 45, fairness: 68 },
  ];

  const progressPercentage = (
    [
      sessionData.dataUploaded,
      sessionData.dataPreprocessed,
      sessionData.modelTrained,
      sessionData.biasDetected,
      sessionData.ethicsEvaluated,
      sessionData.reportGenerated
    ].filter(Boolean).length / 6
  ) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
          Bias Detection Dashboard
        </h1>
        <p className="text-gray-400">
          Real-time monitoring and analysis of AI model fairness
        </p>
      </motion.div>

      {/* API Status Alert */}
      {apiStatus === 'offline' && (
        <Alert variant="error" title="⚠️ Backend Offline">
          Cannot connect to backend API. Make sure Flask server is running on http://localhost:5000
        </Alert>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          <div className="col-span-4 flex justify-center py-12">
            <Spinner size="lg" text="Loading metrics..." />
          </div>
        ) : biasMetrics ? (
          <>
            <MetricTile
              title="Bias Score"
              value={biasMetrics.biasScore}
              unit="%"
              icon={AlertCircle}
              color="red"
              trend={-8}
              delay={0}
            />
            <MetricTile
              title="Fairness Rating"
              value={biasMetrics.fairnessRating}
              unit="/5.0"
              icon={Users}
              color="green"
              trend={12}
              delay={0.1}
            />
            <MetricTile
              title="Model Accuracy"
              value={biasMetrics.accuracyScore}
              unit="%"
              icon={Brain}
              color="blue"
              trend={5}
              delay={0.2}
            />
            <MetricTile
              title="Risk Level"
              value={biasMetrics.riskLevel}
              icon={TrendingUp}
              color="purple"
              delay={0.3}
            />
          </>
        ) : null}
      </div>

      {/* Workflow Progress */}
      <Card delay={0.35}>
        <h3 className="text-lg font-semibold mb-4">Workflow Progress</h3>
        <ProgressBar value={progressPercentage} max={100} color="purple" label={`${Math.round(progressPercentage)}% Complete`} />
        <p className="text-xs text-gray-400 mt-3">Complete all steps to generate comprehensive ethics compliance report</p>
      </Card>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bias Distribution */}
        <Card delay={0.4}>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <AlertCircle size={20} className="text-deepPurple" />
            Bias Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={biasDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
                {biasDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #6C63FF' }}
                cursor={{ fill: 'rgba(108, 99, 255, 0.1)' }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Fairness Metrics */}
        <Card delay={0.5}>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Users size={20} className="text-neonBlue" />
            Fairness Metrics
          </h3>
          <div className="space-y-4">
            {fairnessMetrics.map((metric, idx) => (
              <div key={idx}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-300">{metric.name}</span>
                  <span className="text-sm font-semibold text-neonBlue">{metric.value}%</span>
                </div>
                <ProgressBar value={metric.value} max={100} color="blue" />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Trend Chart */}
      <Card delay={0.6}>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp size={20} className="text-softPink" />
          Bias vs Fairness Trend
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis stroke="#64748B" />
            <YAxis stroke="#64748B" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1E293B', border: '1px solid #6C63FF' }}
              cursor={{ stroke: '#6C63FF', strokeWidth: 2 }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="bias"
              stroke="#FF4757"
              strokeWidth={2}
              dot={{ fill: '#FF4757', r: 5 }}
              activeDot={{ r: 7 }}
            />
            <Line
              type="monotone"
              dataKey="fairness"
              stroke="#2ED573"
              strokeWidth={2}
              dot={{ fill: '#2ED573', r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Status Information */}
      <Card delay={0.7} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Models Analyzed', value: 3, icon: '🤖' },
          { label: 'Datasets Processed', value: 8, icon: '📊' },
          { label: 'Bias Cases Found', value: 24, icon: '⚠️' },
          { label: 'Mitigations Applied', value: 12, icon: '✅' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            className="text-center p-4 rounded-lg bg-gray-800/50 border border-gray-700 hover-scale"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-2xl mb-2">{stat.icon}</div>
            <p className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">{stat.value}</p>
            <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </Card>

      {/* Workflow Steps */}
      <Card delay={0.8}>
        <h3 className="text-lg font-semibold mb-4">Workflow Steps</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { step: 1, name: 'Upload Data', status: sessionData.dataUploaded, icon: '📤' },
            { step: 2, name: 'Preprocess', status: sessionData.dataPreprocessed, icon: '⚙️' },
            { step: 3, name: 'Train Model', status: sessionData.modelTrained, icon: '🧠' },
            { step: 4, name: 'Detect Bias', status: sessionData.biasDetected, icon: '🔍' },
            { step: 5, name: 'Evaluate Ethics', status: sessionData.ethicsEvaluated, icon: '⚖️' },
            { step: 6, name: 'Generate Report', status: sessionData.reportGenerated, icon: '📄' },
          ].map((item) => (
            <div key={item.step} className="p-4 rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{item.icon}</span>
                {item.status ? (
                  <Badge variant="success">✓ Done</Badge>
                ) : (
                  <Badge variant="default">Pending</Badge>
                )}
              </div>
              <p className="text-sm font-medium">{item.name}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;

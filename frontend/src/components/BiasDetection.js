import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, BarChart3, CheckCircle } from 'lucide-react';
import { Card, Button, Alert, Badge, MetricTile } from './UIComponents';
import api from '../services/api';

const BiasDetection = ({ sessionData, updateSession }) => {
  const [detecting, setDetecting] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleDetect = async () => {
    setDetecting(true);
    setError(null);

    try {
      const response = await api.detectBias([]);

      if (response.data.success) {
        setResult(response.data.data);
        updateSession({ biasDetected: true });
      } else {
        setError(response.data.error);
      }
    } catch (err) {
      setError(err.message || 'Bias detection failed');
    }

    setDetecting(false);
  };

  const getBiasColor = (percentage) => {
    if (percentage < 5) return 'success';
    if (percentage < 15) return 'warning';
    return 'danger';
  };

  const getBiasLabel = (percentage) => {
    if (percentage < 5) return 'Low Bias';
    if (percentage < 15) return 'Moderate Bias';
    return 'High Bias';
  };

  if (!sessionData.modelTrained) {
    return (
      <Alert variant="warning" title="Model Not Trained">
        Please train a model first before detecting bias.
      </Alert>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-lg bg-gradient-secondary flex items-center justify-center">
          <AlertTriangle className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white">Bias Detection</h2>
      </div>

      {error && (
        <Alert variant="danger" title="Error">
          {error}
        </Alert>
      )}

      {!result ? (
        <Card>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Analyze Model for Bias</h3>
              <p className="text-gray-300 mb-4">
                This analysis will calculate fairness metrics across all sensitive attributes identified during preprocessing.
              </p>

              <div className="space-y-3 mb-6">
                <p className="text-white font-semibold">Metrics calculated:</p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accentGreen mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300"><strong>Demographic Parity:</strong> Equal positive prediction rates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accentGreen mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300"><strong>Equal Opportunity:</strong> Equal true positive rates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accentGreen mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300"><strong>Disparate Impact:</strong> Ratio of positive outcomes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accentGreen mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300"><strong>Predictive Parity:</strong> Equal positive predictive values</span>
                  </li>
                </ul>
              </div>
            </div>

            <Button
              onClick={handleDetect}
              disabled={detecting}
              className="w-full bg-gradient-secondary"
            >
              {detecting ? (
                <>
                  <BarChart3 className="w-5 h-5 mr-2 animate-spin" />
                  <span>Detecting Bias...</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  Analyze for Bias
                </>
              )}
            </Button>
          </div>
        </Card>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <BarChart3 className="w-6 h-6 text-neonBlue" />
                <h3 className="text-xl font-semibold text-white">Bias Detection Results</h3>
              </div>
              <Badge variant={getBiasColor(result.overall_bias_percentage)}>
                {getBiasLabel(result.overall_bias_percentage)}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <MetricTile
                title="Demographic Parity"
                value={(result.demographic_parity * 100).toFixed(1)}
                unit="%"
              />
              <MetricTile
                title="Equal Opportunity"
                value={(result.equal_opportunity * 100).toFixed(1)}
                unit="%"
              />
              <MetricTile
                title="Disparate Impact"
                value={(result.disparate_impact * 100).toFixed(1)}
                unit="%"
              />
              <MetricTile
                title="Predictive Parity"
                value={(result.predictive_parity * 100).toFixed(1)}
                unit="%"
              />
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold text-white mb-4">Bias Summary by Group</h3>
            <div className="space-y-3">
              {Object.entries(result.group_metrics || {}).map(([group, metrics]) => (
                <div key={group} className="p-4 bg-darkCard rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-semibold">{group}</span>
                    <Badge variant={getBiasColor(metrics.bias_percentage)}>
                      {(metrics.bias_percentage).toFixed(1)}%
                    </Badge>
                  </div>
                  <div className="text-sm text-gray-400">
                    Positive Rate: {(metrics.positive_rate * 100).toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default BiasDetection;

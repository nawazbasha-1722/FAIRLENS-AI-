import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Scale, CheckCircle } from 'lucide-react';
import { Card, Button, Alert, MetricTile, Badge, ProgressBar, Spinner } from './UIComponents';
import api from '../services/api';

const EthicsEvaluation = ({ sessionData, updateSession }) => {
  const [evaluating, setEvaluating] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleEvaluate = async () => {
    setEvaluating(true);
    setError(null);

    try {
      const response = await api.evaluateEthics();

      if (response.data.success) {
        setResult(response.data.data);
        updateSession({ ethicsEvaluated: true });
      } else {
        setError(response.data.error);
      }
    } catch (err) {
      setError(err.message || 'Ethics evaluation failed');
    }

    setEvaluating(false);
  };

  if (!sessionData.biasDetected) {
    return (
      <Alert variant="warning" title="Bias Not Detected">
        Please complete bias detection first before ethics evaluation.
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
          <Scale className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white">Ethics Evaluation</h2>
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
              <h3 className="text-xl font-semibold text-white mb-4">Evaluate Model Ethics</h3>
              <p className="text-gray-300 mb-6">
                Assess the ethical implications and compliance status of your model across multiple dimensions.
              </p>

              <div className="space-y-3 mb-6">
                <div className="p-4 bg-darkCard rounded-lg">
                  <p className="text-white font-semibold mb-2">Evaluation Areas:</p>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>✓ Fairness Assessment</li>
                    <li>✓ Transparency & Explainability</li>
                    <li>✓ Accountability Measures</li>
                    <li>✓ Regulatory Compliance</li>
                    <li>✓ Risk Assessment</li>
                  </ul>
                </div>
              </div>
            </div>

            <Button
              onClick={handleEvaluate}
              disabled={evaluating}
              className="w-full bg-gradient-secondary"
            >
              {evaluating ? (
                <>
                  <Spinner size="sm" />
                  <span className="ml-2">Evaluating Ethics...</span>
                </>
              ) : (
                <>
                  <Scale className="w-5 h-5 mr-2" />
                  Run Ethics Evaluation
                </>
              )}
            </Button>
          </div>
        </Card>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Evaluation Results</h3>
              <Badge variant="success">Complete</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <MetricTile
                title="Ethics Score"
                value={(result.ethics_score * 100).toFixed(1)}
                unit="/100"
              />
              <MetricTile
                title="Fairness Rating"
                value={(result.fairness_rating * 100).toFixed(1)}
                unit="%"
              />
              <MetricTile
                title="Compliance"
                value={(result.compliance_score * 100).toFixed(1)}
                unit="%"
              />
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold text-white mb-4">Ethical Assessment</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Fairness</span>
                  <span className="text-white font-semibold">{(result.fairness_rating * 100).toFixed(0)}%</span>
                </div>
                <ProgressBar value={result.fairness_rating * 100} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Transparency</span>
                  <span className="text-white font-semibold">{(result.transparency_score * 100).toFixed(0)}%</span>
                </div>
                <ProgressBar value={result.transparency_score * 100} />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Accountability</span>
                  <span className="text-white font-semibold">{(result.accountability_score * 100).toFixed(0)}%</span>
                </div>
                <ProgressBar value={result.accountability_score * 100} />
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold text-white mb-4">Recommendations</h3>
            <div className="space-y-2">
              {result.recommendations && result.recommendations.map((rec, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-darkCard rounded-lg">
                  <CheckCircle className="w-5 h-5 text-neonBlue mt-0.5 flex-shrink-0" />
                  <span className="text-gray-300">{rec}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default EthicsEvaluation;

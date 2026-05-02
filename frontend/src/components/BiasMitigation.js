import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, CheckCircle } from 'lucide-react';
import { Card, Button, Alert, MetricTile, Badge, ProgressBar, Spinner } from './UIComponents';
import api from '../services/api';

const BiasMitigation = ({ sessionData, updateSession }) => {
  const [technique, setTechnique] = useState('resampling');
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleApply = async () => {
    setApplying(true);
    setError(null);
    try {
      const config = { technique, sensitive_attribute: 'gender', params: { strategy: 'balance' } };
      const response = await api.mitigateBias(config);
      if (response.data.success) { setResult(response.data.data); updateSession({ biasMitigation: true }); }
      else { setError(response.data.error); }
    } catch (err) { setError(err.message || 'Bias mitigation failed'); }
    setApplying(false);
  };

  if (!sessionData.biasDetected) {
    return <Alert variant="warning" title="Bias Not Detected">Please complete bias detection first.</Alert>;
  }

  const mitigation_techniques = [
    { value: 'resampling', label: 'Resampling', desc: 'Balance classes by resampling' },
    { value: 'reweighting', label: 'Reweighting', desc: 'Apply sample weights' },
    { value: 'fairness_constraints', label: 'Fairness Constraints', desc: 'Train with constraints' },
    { value: 'post_processing', label: 'Post-Processing', desc: 'Adjust predictions' }
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-lg bg-gradient-fair flex items-center justify-center">
          <Zap className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white">Bias Mitigation</h2>
      </div>
      {error && <Alert variant="danger" title="Error">{error}</Alert>}
      {!result ? (
        <Card>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Select Mitigation Technique</h3>
              <p className="text-gray-300 mb-6">Choose a technique to reduce bias.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {mitigation_techniques.map((tech) => (
                  <motion.button key={tech.value} onClick={() => setTechnique(tech.value)} whileHover={{ scale: 1.05 }} className={`p-4 rounded-lg border-2 transition-all text-left ${technique === tech.value ? 'border-accentGreen bg-accentGreen/20' : 'border-darkCard bg-darkCard/50'}`}>
                    <div className="font-semibold text-white mb-2">{tech.label}</div>
                    <div className="text-sm text-gray-400">{tech.desc}</div>
                  </motion.button>
                ))}
              </div>
            </div>
            <Button onClick={handleApply} disabled={applying} className="w-full bg-gradient-fair">
              {applying ? <>Applying...</> : <>Apply Mitigation</>}
            </Button>
          </div>
        </Card>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="border-2 border-accentGreen">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-6 h-6 text-accentGreen" />
              <h3 className="text-xl font-semibold text-accentGreen">Mitigation Applied!</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <MetricTile title="Bias Reduction" value={(result.bias_reduction * 100).toFixed(1)} unit="%" />
              <MetricTile title="Fairness Score" value={(result.new_fairness_score * 100).toFixed(1)} unit="%" />
              <MetricTile title="Accuracy" value={(result.new_accuracy * 100).toFixed(1)} unit="%" />
              <MetricTile title="Improvement" value={(result.improvement * 100).toFixed(1)} unit="%" />
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default BiasMitigation;

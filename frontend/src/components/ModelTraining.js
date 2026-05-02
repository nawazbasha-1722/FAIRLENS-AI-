import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, CheckCircle } from 'lucide-react';
import { Card, Button, Alert, MetricTile, Spinner } from './UIComponents';
import api from '../services/api';

const ModelTraining = ({ sessionData, updateSession }) => {
  const [modelType, setModelType] = useState('logistic');
  const [training, setTraining] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleTrain = async () => {
    setTraining(true);
    setError(null);

    try {
      const config = {
        model_type: modelType,
        params: {}
      };

      const response = await api.trainModel(config);

      if (response.data.success) {
        setResult(response.data.data);
        updateSession({ modelTrained: true });
      } else {
        setError(response.data.error);
      }
    } catch (err) {
      setError(err.message || 'Model training failed');
    }

    setTraining(false);
  };

  const models = [
    { value: 'logistic', label: 'Logistic Regression', desc: 'Binary classification & interpretability' },
    { value: 'decision_tree', label: 'Decision Tree', desc: 'Non-linear relationships & feature importance' },
    { value: 'random_forest', label: 'Random Forest', desc: 'High accuracy & robust predictions' }
  ];

  if (!sessionData.dataUploaded) {
    return (
      <Alert variant="warning" title="Data Not Uploaded">
        Please upload and preprocess your data first before training a model.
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
        <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white">Model Training</h2>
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
              <h3 className="text-xl font-semibold text-white mb-4">Select ML Algorithm</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {models.map((model) => (
                  <motion.button
                    key={model.value}
                    onClick={() => setModelType(model.value)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      modelType === model.value
                        ? 'border-deepPurple bg-deepPurple/20'
                        : 'border-darkCard bg-darkCard/50 hover:border-neonBlue'
                    }`}
                  >
                    <div className="font-semibold text-white mb-2">{model.label}</div>
                    <div className="text-sm text-gray-400">{model.desc}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleTrain}
              disabled={training}
              className="w-full bg-gradient-primary"
            >
              {training ? (
                <>
                  <Spinner size="sm" />
                  <span className="ml-2">Training Model...</span>
                </>
              ) : (
                <>
                  <Brain className="w-5 h-5 mr-2" />
                  Train Model
                </>
              )}
            </Button>
          </div>
        </Card>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="border-2 border-accentGreen">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-accentGreen" />
              <h3 className="text-xl font-semibold text-accentGreen">Training Complete!</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <MetricTile
                title="Accuracy"
                value={(result.metrics.accuracy * 100).toFixed(1)}
                unit="%"
                icon={CheckCircle}
                variant="success"
              />
              <MetricTile
                title="Precision"
                value={(result.metrics.precision * 100).toFixed(1)}
                unit="%"
                icon={CheckCircle}
                variant="success"
              />
              <MetricTile
                title="Recall"
                value={(result.metrics.recall * 100).toFixed(1)}
                unit="%"
                icon={CheckCircle}
                variant="success"
              />
              <MetricTile
                title="F1 Score"
                value={(result.metrics.f1_score * 100).toFixed(1)}
                unit="%"
                icon={CheckCircle}
                variant="success"
              />
            </div>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold text-white mb-4">Model Details</h3>
            <div className="space-y-2 text-gray-300">
              <p><strong>Type:</strong> {result.model_type}</p>
              <p><strong>Saved At:</strong> {result.model_path}</p>
              <p><strong>Training Samples:</strong> {result.training_samples}</p>
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ModelTraining;

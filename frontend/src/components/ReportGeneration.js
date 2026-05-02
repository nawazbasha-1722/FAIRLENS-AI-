import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle } from 'lucide-react';
import { Card, Button, Alert, Badge, Spinner } from './UIComponents';
import api from '../services/api';

const ReportGeneration = ({ sessionData, updateSession }) => {
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleGenerate = async () => {
    setGenerating(true);
    setError(null);

    try {
      const response = await api.generateReport();

      if (response.data.success) {
        setResult(response.data.data);
        updateSession({ reportGenerated: true });
      } else {
        setError(response.data.error);
      }
    } catch (err) {
      setError(err.message || 'Report generation failed');
    }

    setGenerating(false);
  };

  const handleDownload = async () => {
    if (result && result.report_path) {
      try {
        const filename = result.report_path.split('/').pop();
        const response = await api.downloadReport(filename);
        
        if (!response.success) {
          setError('Failed to download report: ' + response.error);
        }
      } catch (err) {
        setError('Download failed: ' + err.message);
      }
    }
  };

  if (!sessionData.biasDetected) {
    return (
      <Alert variant="warning" title="Bias Not Detected">
        Please complete bias detection first before generating a report.
      </Alert>
    );
  }

  const reportSections = [
    { title: 'Executive Summary', icon: '📊' },
    { title: 'Risk Assessment Results', icon: '⚠️' },
    { title: 'Detailed Bias Metrics', icon: '📈' },
    { title: 'Compliance Status', icon: '✅' },
    { title: 'Recommendations', icon: '💡' },
    { title: 'Visualization Charts', icon: '📉' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-lg bg-gradient-fair flex items-center justify-center">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white">Report Generation</h2>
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
              <h3 className="text-xl font-semibold text-white mb-4">Generate Compliance Report</h3>
              <p className="text-gray-300 mb-6">
                Generate a comprehensive PDF report containing all analysis results and recommendations.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {reportSections.map((section, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center gap-3 p-3 bg-darkCard rounded-lg"
                  >
                    <span className="text-2xl">{section.icon}</span>
                    <span className="text-gray-300">{section.title}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={generating}
              className="w-full bg-gradient-fair"
            >
              {generating ? (
                <>
                  <Spinner size="sm" />
                  <span className="ml-2">Generating Report...</span>
                </>
              ) : (
                <>
                  <FileText className="w-5 h-5 mr-2" />
                  Generate Report
                </>
              )}
            </Button>
          </div>
        </Card>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="border-2 border-accentGreen">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-6 h-6 text-accentGreen" />
              <h3 className="text-xl font-semibold text-accentGreen">Report Generated Successfully!</h3>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-darkCard rounded-lg">
                <p className="text-gray-400 text-sm mb-2">Report Path</p>
                <p className="text-white font-mono text-sm break-all">{result.report_path}</p>
              </div>

              <div className="p-4 bg-darkCard rounded-lg">
                <p className="text-gray-400 text-sm mb-2">Report Generated At</p>
                <p className="text-white">{new Date(result.generated_at).toLocaleString()}</p>
              </div>

              <div className="p-4 bg-darkCard rounded-lg">
                <p className="text-gray-400 text-sm mb-2">File Size</p>
                <p className="text-white">{result.file_size} bytes</p>
              </div>
            </div>

            <Button
              onClick={handleDownload}
              className="w-full mt-6 bg-gradient-primary"
            >
              <Download className="w-5 h-5 mr-2" />
              Download PDF Report
            </Button>
          </Card>

          <Card>
            <h3 className="text-xl font-semibold text-white mb-4">Report Contents</h3>
            <div className="space-y-2">
              {reportSections.map((section, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-darkCard rounded-lg">
                  <span className="text-2xl">{section.icon}</span>
                  <span className="text-gray-300">{section.title}</span>
                  <CheckCircle className="w-4 h-4 text-accentGreen ml-auto" />
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ReportGeneration;

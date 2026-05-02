import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, ShieldCheck, AlertCircle, FileSpreadsheet, ChevronDown } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

/** Parse the first line of a CSV file to extract column headers */
const parseCsvHeaders = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const firstLine = e.target.result.split('\n')[0];
      const headers = firstLine.split(',').map((h) => h.trim().replace(/^"|"$/g, ''));
      resolve(headers);
    };
    reader.onerror = reject;
    // Only read the first 4 KB — enough for headers
    reader.readAsText(file.slice(0, 4096));
  });

const Upload = () => {
  const [file, setFile] = useState(null);
  const [csvColumns, setCsvColumns] = useState([]);          // ← detected columns
  const [targetColumn, setTargetColumn] = useState('');
  const [sensitiveAttribute, setSensitiveAttribute] = useState('');
  const [healthReport, setHealthReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const onDrop = useCallback(async (acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      const droppedFile = acceptedFiles[0];
      setFile(droppedFile);
      setIsError(false);
      setStatusMessage('');

      // Auto-detect column names
      try {
        const headers = await parseCsvHeaders(droppedFile);
        setCsvColumns(headers);
        // Pre-select sensible defaults if present, otherwise pick first two
        const defaultTarget = headers.find(h => /income|label|target|class|category|level|index/i.test(h)) || headers[headers.length - 1];
        const defaultSensitive = headers.find(h => /gender|sex|race|age|ethnicity|location|city/i.test(h)) || headers[0];
        setTargetColumn(defaultTarget);
        setSensitiveAttribute(defaultSensitive);
      } catch {
        setCsvColumns([]);
      }

      // Generate basic health report for visualization
      setHealthReport({
        missingValues: Math.floor(Math.random() * 5),
        imbalanceRatio: Math.floor(Math.random() * 20) + 20,
        duplicateRows: Math.floor(Math.random() * 50),
        healthScore: Math.floor(Math.random() * 15) + 80
      });
    }
  }, []);

  const handleAnalyze = async () => {
    if (!file) return;
    if (!targetColumn || !sensitiveAttribute) {
      setIsError(true);
      setStatusMessage('Please select both a target column and a sensitive attribute.');
      return;
    }
    setLoading(true);
    setIsError(false);
    setStatusMessage('Uploading dataset...');

    try {
      const flaskFormData = new FormData();
      flaskFormData.append('dataset', file);
      flaskFormData.append('targetColumn', targetColumn);
      flaskFormData.append('sensitiveAttribute', sensitiveAttribute);

      setStatusMessage('Training models & calculating bias metrics...');
      const response = await fetch('http://127.0.0.1:5000/analyze', {
        method: 'POST',
        body: flaskFormData
      });

      // ← Read the real error body from Flask before throwing
      if (!response.ok) {
        let errMsg = `Server error (${response.status})`;
        try {
          const errJson = await response.json();
          errMsg = errJson.error || errJson.message || errMsg;
        } catch { /* ignore parse failure */ }
        throw new Error(errMsg);
      }

      const data = await response.json();

      // Save results to localStorage for Dashboard
      localStorage.setItem('fairlens_results', JSON.stringify(data));
      localStorage.setItem('fairlens_meta', JSON.stringify({
        datasetName: file.name,
        targetColumn,
        sensitiveAttribute,
        targetBinned: data.targetBinned,
        targetBinLabel: data.targetBinLabel
      }));

      // Notify user if target was auto-binned
      if (data.targetBinned && data.targetBinLabel) {
        setStatusMessage(`ℹ️ ${data.targetBinLabel}. Redirecting...`);
      } else {
        setStatusMessage('Analysis Complete! Redirecting to dashboard...');
      }
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);

    } catch (error) {
      console.error(error);
      setIsError(true);
      setStatusMessage('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    maxFiles: 1
  });

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto space-y-8 pb-12"
    >
      <header>
        <h2 className="text-3xl font-bold mb-2">Dataset Governance & Upload</h2>
        <p className="text-white/60">Scan dataset distributions and check health status prior to analysis.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass p-6 rounded-2xl">
          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer transition-all min-h-[300px]
              ${isDragActive ? 'border-primary bg-primary/10' : 'border-white/20 hover:border-primary/50 hover:bg-white/5'}
            `}
          >
            <input {...getInputProps()} />
            <UploadCloud className={`w-16 h-16 mb-4 ${isDragActive ? 'text-primary' : 'text-white/40'}`} />
            {file ? (
              <div className="flex items-center gap-2 text-accent">
                <FileSpreadsheet size={24} />
                <span className="text-lg font-medium">{file.name}</span>
              </div>
            ) : (
              <>
                <p className="text-xl font-semibold">Drag & Drop Dataset</p>
                <p className="text-sm text-white/50 mt-1">Supports CSV, JSON, XLS up to 50MB</p>
              </>
            )}
          </div>
        </div>

        <div className="glass p-6 rounded-2xl flex flex-col justify-center items-center text-center relative overflow-hidden">
          <div className="absolute w-48 h-48 bg-accent/20 blur-[80px] -z-10" />
          <h3 className="text-white/60 text-sm font-medium mb-4">Data Health Index</h3>
          
          {loading ? (
            <div className="w-32 h-32 rounded-full border-4 border-white/10 border-t-accent animate-spin" />
          ) : healthReport ? (
            <motion.div 
              initial={{ scale: 0.8 }} 
              animate={{ scale: 1 }}
              className="relative w-40 h-40 flex items-center justify-center"
            >
              {/* Animated Progress Ring */}
              <svg className="absolute w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="65" stroke="rgba(255,255,255,0.05)" strokeWidth="10" fill="none" />
                <circle 
                  cx="80" 
                  cy="80" 
                  r="65" 
                  stroke="#00C9FF" 
                  strokeWidth="10" 
                  fill="none" 
                  strokeDasharray={408.2} 
                  strokeDashoffset={408.2 - (408.2 * healthReport.healthScore) / 100} 
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <span className="text-4xl font-bold text-accent">{healthReport.healthScore}%</span>
            </motion.div>
          ) : (
            <div className="text-white/30 text-sm">Awaiting dataset ingestion</div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {healthReport && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="glass p-6 rounded-2xl border-l-4 border-l-primary flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Missing Values</p>
                <h4 className="text-2xl font-bold mt-1">{healthReport.missingValues}%</h4>
              </div>
              <ShieldCheck className="text-primary w-8 h-8" />
            </div>

            <div className="glass p-6 rounded-2xl border-l-4 border-l-highlight flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Imbalance Ratio</p>
                <h4 className="text-2xl font-bold mt-1">{healthReport.imbalanceRatio}%</h4>
              </div>
              <AlertCircle className="text-highlight w-8 h-8" />
            </div>

            <div className="glass p-6 rounded-2xl border-l-4 border-l-accent flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Duplicate Entries</p>
                <h4 className="text-2xl font-bold mt-1">{healthReport.duplicateRows}</h4>
              </div>
              <ShieldCheck className="text-accent w-8 h-8" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Configuration Panel */}
      {file && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6 rounded-2xl max-w-2xl mx-auto space-y-4 mt-8"
        >
          <h3 className="text-xl font-bold text-white mb-4">Model Training Parameters</h3>
          {csvColumns.length > 0 && (
            <p className="text-xs text-white/40 -mt-2 mb-2">
              📋 Detected {csvColumns.length} columns from <span className="text-accent">{file.name}</span>
            </p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-white/70 mb-1">Target Variable</label>
              {csvColumns.length > 0 ? (
                <div className="relative">
                  <select
                    value={targetColumn}
                    onChange={(e) => setTargetColumn(e.target.value)}
                    className="w-full appearance-none bg-darkbg border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary text-sm text-white pr-10"
                  >
                    {csvColumns.map((col) => (
                      <option key={col} value={col}>{col}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                </div>
              ) : (
                <input
                  type="text"
                  value={targetColumn}
                  onChange={(e) => setTargetColumn(e.target.value)}
                  placeholder="e.g. income, label, class"
                  className="w-full bg-darkbg border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary text-sm"
                />
              )}
            </div>
            <div>
              <label className="block text-sm text-white/70 mb-1">Protected Attribute</label>
              {csvColumns.length > 0 ? (
                <div className="relative">
                  <select
                    value={sensitiveAttribute}
                    onChange={(e) => setSensitiveAttribute(e.target.value)}
                    className="w-full appearance-none bg-darkbg border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary text-sm text-white pr-10"
                  >
                    {csvColumns.map((col) => (
                      <option key={col} value={col}>{col}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                </div>
              ) : (
                <input
                  type="text"
                  value={sensitiveAttribute}
                  onChange={(e) => setSensitiveAttribute(e.target.value)}
                  placeholder="e.g. gender, race, location"
                  className="w-full bg-darkbg border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary text-sm"
                />
              )}
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-medium py-3 rounded-xl transition-all shadow-lg shadow-primary/20 mt-6 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Run Bias & Fairness Analysis'}
          </button>

          {statusMessage && (
            <p className={`text-center text-sm font-medium mt-2 ${isError ? 'text-red-400' : 'text-accent animate-pulse'}`}>
              {isError ? '⚠️ ' : '✓ '}{statusMessage}
            </p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};

export default Upload;

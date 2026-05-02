import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileText, CheckCircle } from 'lucide-react';
import { Card, Button, Alert, Spinner } from './UIComponents';
import api from '../services/api';

const DataUpload = ({ updateSession }) => {
  const [file, setFile] = useState(null);
  const [uploadResult, setUploadResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => { e.preventDefault(); e.stopPropagation(); setDragActive(e.type !== 'dragleave'); };
  const handleDrop = (e) => { e.preventDefault(); e.stopPropagation(); setDragActive(false); if(e.dataTransfer.files?.[0]) { const f = e.dataTransfer.files[0]; f.name.endsWith('.csv') ? (setFile(f), setError(null)) : setError('CSV only'); } };
  const handleFileChange = (e) => { if(e.target.files?.[0]) { const f = e.target.files[0]; f.name.endsWith('.csv') ? (setFile(f), setError(null)) : (setError('CSV only'), setFile(null)); } };

  const handleUpload = async () => {
    if (!file) { setError('Select a file'); return; }
    setLoading(true); setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await api.uploadDataset(formData);
      if (response.data.success) { setUploadResult(response.data.data); updateSession({ dataUploaded: true, dataPreprocessed: true }); }
      else { setError(response.data.error || 'Upload failed'); }
    } catch (err) { setError(err.message || 'Upload failed'); }
    setLoading(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
          <Upload className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white">Data Upload</h2>
      </div>
      {error && <Alert variant="danger" title="Error">{error}</Alert>}
      {!uploadResult ? (
        <Card>
          <div className="space-y-6">
            <div onDragEnter={handleDrag} onDragLeave={handleDrag} onDragOver={handleDrag} onDrop={handleDrop} className={`p-8 rounded-lg border-2 border-dashed transition-all ${dragActive ? 'border-neonBlue bg-neonBlue/10' : 'border-darkCard'}`}>
              <div className="text-center">
                <Upload className="w-12 h-12 text-neonBlue mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Drag CSV file here</h3>
                <p className="text-gray-400 mb-4">or click to select</p>
                <motion.label whileHover={{ scale: 1.05 }} className="inline-block px-6 py-2 bg-gradient-primary rounded-lg text-white cursor-pointer">
                  Browse Files
                  <input type="file" accept=".csv" onChange={handleFileChange} className="hidden" />
                </motion.label>
              </div>
            </div>
            {file && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-darkCard rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-neonBlue" />
                    <div>
                      <p className="text-white font-semibold">{file.name}</p>
                      <p className="text-gray-400 text-sm">{(file.size / 1024).toFixed(2)} KB</p>
                    </div>
                  </div>
                  <button onClick={() => setFile(null)} className="text-gray-400">✕</button>
                </div>
              </motion.div>
            )}
            <Button onClick={handleUpload} disabled={loading || !file} className="w-full bg-gradient-primary">
              {loading ? <>Uploading...</> : <>Upload</>}
            </Button>
          </div>
        </Card>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <Card className="border-2 border-accentGreen">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-6 h-6 text-accentGreen" />
              <h3 className="text-accentGreen">Upload Successful!</h3>
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div className="p-4 bg-darkCard rounded-lg">
                <p className="text-gray-400 text-sm">Rows</p>
                <p className="text-2xl text-neonBlue">{uploadResult.rows}</p>
              </div>
              <div className="p-4 bg-darkCard rounded-lg">
                <p className="text-gray-400 text-sm">Columns</p>
                <p className="text-2xl text-neonBlue">{uploadResult.columns}</p>
              </div>
              <div className="p-4 bg-darkCard rounded-lg">
                <p className="text-gray-400 text-sm">Size</p>
                <p className="text-2xl text-neonBlue">{(uploadResult.file_size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <div className="p-4 bg-darkCard rounded-lg">
                <p className="text-gray-400 text-sm">Status</p>
                <p className="text-2xl text-accentGreen">Ready</p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default DataUpload;

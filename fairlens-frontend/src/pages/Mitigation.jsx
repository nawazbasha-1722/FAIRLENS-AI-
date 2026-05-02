import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck, UploadCloud, FileSpreadsheet, ChevronDown,
  Zap, BarChart3, Sliders, ArrowRight, CheckCircle2, AlertTriangle, Loader2
} from 'lucide-react';

// ─── helpers ────────────────────────────────────────────────────────────────

const parseCsvHeaders = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const firstLine = e.target.result.split('\n')[0];
      const headers = firstLine.split(',').map((h) => h.trim().replace(/^"|"$/g, ''));
      resolve(headers);
    };
    reader.onerror = reject;
    reader.readAsText(file.slice(0, 4096));
  });

const riskColor = (r) => {
  if (r === 'Low')    return 'text-green-400 bg-green-400/10 border-green-400/30';
  if (r === 'Medium') return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
  return                     'text-red-400 bg-red-400/10 border-red-400/30';
};

const delta = (before, after) => {
  const d = after - before;
  const sign = d > 0 ? '+' : '';
  return { label: `${sign}${d.toFixed(4)}`, positive: d >= 0 };
};

// ─── Strategy definitions ─────────────────────────────────────────────────

const STRATEGIES = [
  {
    id: 'reweighing',
    name: 'Sample Reweighing',
    icon: BarChart3,
    color: 'from-primary to-blue-500',
    border: 'border-primary/40',
    glow: 'shadow-primary/20',
    description:
      'Assigns higher training weights to under-represented (group, label) combinations. ' +
      'No data is removed — the model simply learns to pay more attention to minority group samples.',
    tag: 'Pre-processing',
  },
  {
    id: 'feature_suppression',
    name: 'Feature Suppression',
    icon: Sliders,
    color: 'from-accent to-cyan-400',
    border: 'border-accent/40',
    glow: 'shadow-accent/20',
    description:
      'Identifies and removes features that are highly correlated with the sensitive attribute ' +
      'before training, reducing the proxy pathways through which bias leaks into predictions.',
    tag: 'Pre-processing',
  },
  {
    id: 'threshold_optimizer',
    name: 'Threshold Optimizer',
    icon: Zap,
    color: 'from-highlight to-orange-400',
    border: 'border-highlight/40',
    glow: 'shadow-highlight/20',
    description:
      'Finds the optimal per-group classification threshold so that positive-prediction ' +
      'rates are equalised across all demographic groups post-training.',
    tag: 'Post-processing',
  },
];

const MODELS = ['Logistic Regression', 'Random Forest', 'Decision Tree'];

// ─── sub-components ────────────────────────────────────────────────────────

const MetricRow = ({ label, before, after, lowerIsBetter = false }) => {
  const improved = lowerIsBetter ? after < before : after > before;
  return (
    <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
      <span className="text-sm text-white/60">{label}</span>
      <div className="flex items-center gap-3">
        <span className="text-sm text-white/50 line-through">{before}</span>
        <ArrowRight size={14} className="text-white/30" />
        <span className={`text-sm font-semibold ${improved ? 'text-green-400' : 'text-red-400'}`}>
          {after}
        </span>
        <span className={`text-xs px-1.5 py-0.5 rounded-full ${improved ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}`}>
          {improved ? '↑' : '↓'}
        </span>
      </div>
    </div>
  );
};

const ImprovementBadge = ({ value, suffix = '%', lowerIsBetter = false }) => {
  const good = lowerIsBetter ? value <= 0 : value >= 0;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold
      ${good ? 'bg-green-400/15 text-green-400' : 'bg-red-400/15 text-red-400'}`}>
      {value > 0 ? '+' : ''}{value}{suffix}
    </span>
  );
};

// ─── main component ────────────────────────────────────────────────────────

const Mitigation = () => {
  const [file, setFile]                   = useState(null);
  const [csvColumns, setCsvColumns]       = useState([]);
  const [targetColumn, setTargetColumn]   = useState('');
  const [sensitiveAttr, setSensitiveAttr] = useState('');
  const [modelName, setModelName]         = useState('Logistic Regression');
  const [strategy, setStrategy]           = useState('reweighing');
  const [corrThreshold, setCorrThreshold] = useState(0.2);

  const [loading, setLoading]   = useState(false);
  const [result, setResult]     = useState(null);
  const [error, setError]       = useState('');

  // ── file drop ─────────────────────────────────────────────────────────────
  const onDrop = useCallback(async (accepted) => {
    if (!accepted.length) return;
    const f = accepted[0];
    setFile(f);
    setResult(null);
    setError('');
    try {
      const headers = await parseCsvHeaders(f);
      setCsvColumns(headers);
      const defTarget    = headers.find(h => /income|label|target|class|category|level|index/i.test(h)) || headers[headers.length - 1];
      const defSensitive = headers.find(h => /gender|sex|race|age|ethnicity|location|city/i.test(h)) || headers[0];
      setTargetColumn(defTarget);
      setSensitiveAttr(defSensitive);
    } catch {
      setCsvColumns([]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'text/csv': ['.csv'] },
    maxFiles: 1,
  });

  // ── run mitigation ────────────────────────────────────────────────────────
  const handleRun = async () => {
    if (!file || !targetColumn || !sensitiveAttr) return;
    setLoading(true);
    setResult(null);
    setError('');

    const form = new FormData();
    form.append('dataset', file);
    form.append('targetColumn', targetColumn);
    form.append('sensitiveAttribute', sensitiveAttr);
    form.append('modelName', modelName);
    form.append('strategy', strategy);
    if (strategy === 'feature_suppression') {
      form.append('corrThreshold', corrThreshold);
    }

    try {
      const res = await fetch('http://127.0.0.1:5000/mitigate', { method: 'POST', body: form });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || `Server error ${res.status}`);
      }
      setResult(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const activeStrategy = STRATEGIES.find(s => s.id === strategy);

  // ── render ────────────────────────────────────────────────────────────────
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto space-y-8 pb-12"
    >
      {/* Header */}
      <header>
        <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <ShieldCheck className="text-primary w-8 h-8" />
          Bias Mitigation Engine
        </h2>
        <p className="text-white/60">
          Apply state-of-the-art fairness algorithms and compare before/after metrics side-by-side.
        </p>
      </header>

      {/* Strategy selector cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {STRATEGIES.map((s) => {
          const Icon = s.icon;
          const active = strategy === s.id;
          return (
            <motion.button
              key={s.id}
              onClick={() => setStrategy(s.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`glass p-5 rounded-2xl border text-left transition-all relative overflow-hidden
                ${active ? `${s.border} shadow-lg ${s.glow}` : 'border-white/10 hover:border-white/20'}`}
            >
              {active && (
                <motion.div
                  layoutId="stratBg"
                  className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-10`}
                />
              )}
              <div className="relative z-10">
                <div className={`inline-flex p-2 rounded-xl bg-gradient-to-br ${s.color} mb-3`}>
                  <Icon size={20} className="text-white" />
                </div>
                <span className="block text-xs text-white/40 mb-1">{s.tag}</span>
                <h4 className="font-bold text-white mb-2">{s.name}</h4>
                <p className="text-xs text-white/55 leading-relaxed line-clamp-3">{s.description}</p>
              </div>
              {active && (
                <CheckCircle2 size={16} className="absolute top-3 right-3 text-green-400" />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Config panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dataset upload */}
        <div className="glass p-6 rounded-2xl">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <UploadCloud size={18} className="text-primary" /> Dataset
          </h3>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all
              ${isDragActive ? 'border-primary bg-primary/10' : 'border-white/20 hover:border-primary/50 hover:bg-white/5'}`}
          >
            <input {...getInputProps()} />
            {file ? (
              <div className="flex items-center gap-2 text-accent">
                <FileSpreadsheet size={22} />
                <span className="font-medium">{file.name}</span>
              </div>
            ) : (
              <>
                <UploadCloud size={36} className="text-white/30 mb-2" />
                <p className="text-sm text-white/50">Drop CSV here or click to browse</p>
              </>
            )}
          </div>

          {csvColumns.length > 0 && (
            <p className="text-xs text-white/40 mt-2">
              📋 {csvColumns.length} columns detected from <span className="text-accent">{file?.name}</span>
            </p>
          )}
        </div>

        {/* Parameters */}
        <div className="glass p-6 rounded-2xl space-y-4">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <Sliders size={18} className="text-accent" /> Parameters
          </h3>

          {/* Target column */}
          <div>
            <label className="block text-sm text-white/60 mb-1">Target Column</label>
            {csvColumns.length > 0 ? (
              <div className="relative">
                <select
                  value={targetColumn}
                  onChange={(e) => setTargetColumn(e.target.value)}
                  className="w-full appearance-none bg-darkbg border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary pr-10"
                >
                  {csvColumns.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
              </div>
            ) : (
              <input type="text" value={targetColumn} onChange={(e) => setTargetColumn(e.target.value)}
                placeholder="e.g. income" className="w-full bg-darkbg border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            )}
          </div>

          {/* Sensitive attribute */}
          <div>
            <label className="block text-sm text-white/60 mb-1">Protected Attribute</label>
            {csvColumns.length > 0 ? (
              <div className="relative">
                <select
                  value={sensitiveAttr}
                  onChange={(e) => setSensitiveAttr(e.target.value)}
                  className="w-full appearance-none bg-darkbg border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary pr-10"
                >
                  {csvColumns.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
              </div>
            ) : (
              <input type="text" value={sensitiveAttr} onChange={(e) => setSensitiveAttr(e.target.value)}
                placeholder="e.g. gender" className="w-full bg-darkbg border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
            )}
          </div>

          {/* Model */}
          <div>
            <label className="block text-sm text-white/60 mb-1">Model</label>
            <div className="relative">
              <select
                value={modelName}
                onChange={(e) => setModelName(e.target.value)}
                className="w-full appearance-none bg-darkbg border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary pr-10"
              >
                {MODELS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            </div>
          </div>

          {/* Correlation threshold (only for feature suppression) */}
          <AnimatePresence>
            {strategy === 'feature_suppression' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label className="block text-sm text-white/60 mb-1">
                  Correlation Threshold <span className="text-accent font-bold">{corrThreshold}</span>
                </label>
                <input
                  type="range" min="0.05" max="0.9" step="0.05"
                  value={corrThreshold}
                  onChange={(e) => setCorrThreshold(parseFloat(e.target.value))}
                  className="w-full accent-accent"
                />
                <div className="flex justify-between text-xs text-white/30 mt-1">
                  <span>0.05 (aggressive)</span>
                  <span>0.9 (conservative)</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Run button */}
          <button
            onClick={handleRun}
            disabled={loading || !file}
            className={`w-full mt-2 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all
              bg-gradient-to-r ${activeStrategy?.color} text-white
              hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed
              shadow-lg ${activeStrategy?.glow}`}
          >
            {loading ? (
              <><Loader2 size={18} className="animate-spin" /> Running mitigation…</>
            ) : (
              <><Zap size={18} /> Run {activeStrategy?.name}</>
            )}
          </button>
        </div>
      </div>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass border border-red-500/30 rounded-2xl p-4 flex items-start gap-3"
          >
            <AlertTriangle size={20} className="text-red-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-red-400 text-sm">Mitigation Failed</p>
              <p className="text-sm text-white/60 mt-1">{error}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Summary banner */}
            <div className={`glass p-5 rounded-2xl border bg-gradient-to-r ${activeStrategy?.color} bg-opacity-5 ${activeStrategy?.border} flex flex-col md:flex-row md:items-center gap-4`}>
              <div className="flex-1">
                <p className="text-xs text-white/50 mb-1">{result.strategy} · {result.modelName}</p>
                <p className="text-sm text-white/80 leading-relaxed">{result.description}</p>
                {result.targetBinned && (
                  <p className="text-xs text-yellow-400 mt-1">
                    ⚠️ Target column was continuous — auto-binned into Low / Medium / High.
                  </p>
                )}
              </div>
              <div className="flex gap-4 shrink-0">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-400">
                    {result.improvement.biasReductionPercent}%
                  </p>
                  <p className="text-xs text-white/50">Bias Reduction</p>
                </div>
                <div className="text-center">
                  <ImprovementBadge
                    value={parseFloat((result.improvement.accuracyDelta * 100).toFixed(2))}
                    suffix="%"
                    lowerIsBetter={false}
                  />
                  <p className="text-xs text-white/50 mt-1">Accuracy Δ</p>
                </div>
              </div>
            </div>

            {/* Before / After metric comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Baseline */}
              <div className="glass p-6 rounded-2xl border border-red-500/20">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-white/80">Before Mitigation</h4>
                  <span className={`text-xs px-2 py-1 rounded-full border ${riskColor(result.baseline.riskLevel)}`}>
                    {result.baseline.riskLevel} Risk
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm py-2 border-b border-white/5">
                    <span className="text-white/60">Accuracy</span>
                    <span className="font-semibold">{(result.baseline.metrics.accuracy * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between text-sm py-2 border-b border-white/5">
                    <span className="text-white/60">Statistical Parity Diff</span>
                    <span className="font-semibold text-red-400">{result.improvement.spdBefore}</span>
                  </div>
                  <div className="flex justify-between text-sm py-2 border-b border-white/5">
                    <span className="text-white/60">Disparate Impact</span>
                    <span className="font-semibold">{result.improvement.diBefore}</span>
                  </div>
                  <div className="flex justify-between text-sm py-2">
                    <span className="text-white/60">Equal Opportunity Diff</span>
                    <span className="font-semibold">{result.baseline.metrics.equalOpportunityDifference?.toFixed(4)}</span>
                  </div>
                </div>
              </div>

              {/* Mitigated */}
              <div className="glass p-6 rounded-2xl border border-green-500/20">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-white/80">After Mitigation</h4>
                  <span className={`text-xs px-2 py-1 rounded-full border ${riskColor(result.mitigated.riskLevel)}`}>
                    {result.mitigated.riskLevel} Risk
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm py-2 border-b border-white/5">
                    <span className="text-white/60">Accuracy</span>
                    <span className="font-semibold text-green-400">{(result.mitigated.metrics.accuracy * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between text-sm py-2 border-b border-white/5">
                    <span className="text-white/60">Statistical Parity Diff</span>
                    <span className="font-semibold text-green-400">{result.improvement.spdAfter}</span>
                  </div>
                  <div className="flex justify-between text-sm py-2 border-b border-white/5">
                    <span className="text-white/60">Disparate Impact</span>
                    <span className="font-semibold">{result.improvement.diAfter}</span>
                  </div>
                  <div className="flex justify-between text-sm py-2">
                    <span className="text-white/60">Equal Opportunity Diff</span>
                    <span className="font-semibold">{result.mitigated.metrics.equalOpportunityDifference?.toFixed(4)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* SPD improvement bar */}
            <div className="glass p-6 rounded-2xl">
              <h4 className="font-bold mb-4">Statistical Parity Difference — Reduction</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs text-white/50 mb-1">
                    <span>Before</span>
                    <span>{result.improvement.spdBefore}</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(result.improvement.spdBefore * 200, 100)}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full rounded-full bg-red-500"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-white/50 mb-1">
                    <span>After</span>
                    <span>{result.improvement.spdAfter}</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(result.improvement.spdAfter * 200, 100)}%` }}
                      transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                      className="h-full rounded-full bg-green-500"
                    />
                  </div>
                </div>
              </div>
              <p className="text-xs text-white/40 mt-3">
                Lower is better — values closer to 0 indicate equal treatment across groups.
              </p>
            </div>

            {/* Extra info: suppressed features or group thresholds */}
            {result.suppressedFeatures !== undefined && (
              <div className="glass p-5 rounded-2xl border border-accent/20">
                <h4 className="font-bold text-sm mb-2 text-accent">Suppressed Features</h4>
                {result.suppressedFeatures.length === 0 ? (
                  <p className="text-sm text-white/50">No features exceeded the correlation threshold — all features retained.</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {result.suppressedFeatures.map((f) => (
                      <span key={f} className="text-xs px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent">{f}</span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {result.groupThresholds && (
              <div className="glass p-5 rounded-2xl border border-highlight/20">
                <h4 className="font-bold text-sm mb-3 text-highlight">Per-Group Thresholds</h4>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(result.groupThresholds).map(([g, t]) => (
                    <div key={g} className="flex flex-col items-center bg-white/5 rounded-xl px-4 py-3 border border-white/10">
                      <span className="text-xs text-white/50 mb-1">Group {g}</span>
                      <span className="text-lg font-bold text-highlight">{t}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-white/40 mt-3">
                  Each group uses a different decision threshold to equalise positive-prediction rates.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Mitigation;

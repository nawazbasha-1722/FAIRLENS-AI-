import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, Brain, Heart, ShieldOff } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import { GroupComparisonChart, DistributionPieChart, TrendLineChart } from '../components/Charts';
import BiasPlayground from '../components/BiasPlayground';
import InsightsPanel from '../components/InsightsPanel';
import ChatAssistant from '../components/ChatAssistant';

const Dashboard = () => {
  const [selectedModel, setSelectedModel] = useState('Logistic Regression');
  
  const [allModelMetrics, setAllModelMetrics] = useState(() => {
    const stored = localStorage.getItem('fairlens_results');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.models) {
          const mapped = {};
          Object.keys(parsed.models).forEach(m => {
            const mod = parsed.models[m];
            mapped[m] = {
              biasScore: parseFloat(Math.abs(mod.metrics.statisticalParityDifference).toFixed(3)),
              accuracy: parseFloat((mod.metrics.accuracy * 100).toFixed(1)),
              fairnessScore: parseFloat(((1 - Math.abs(mod.metrics.statisticalParityDifference)) * 100).toFixed(1)),
              ethicalRisk: mod.riskLevel
            };
          });
          return mapped;
        }
      } catch (e) {
        console.error('Parsing stored analysis failed', e);
      }
    }
    return {
      'Logistic Regression': { biasScore: 0.15, accuracy: 85.2, fairnessScore: 74.5, ethicalRisk: 'Medium' },
      'Random Forest': { biasScore: 0.25, accuracy: 89.4, fairnessScore: 60.2, ethicalRisk: 'High' },
      'Decision Tree': { biasScore: 0.05, accuracy: 79.1, fairnessScore: 88.5, ethicalRisk: 'Low' }
    };
  });

  const metrics = {
    ...allModelMetrics[selectedModel],
    healthScore: 89.0
  };

  const [insights, setInsights] = useState(() => {
    const stored = localStorage.getItem('fairlens_results');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.models && parsed.models[selectedModel]) {
          return parsed.models[selectedModel].insights;
        }
      } catch (e) {}
    }
    return [
      "Protected feature correlations evaluated.",
      "Review individual prediction probabilities across demographic brackets.",
      "Apply algorithmic adjustments if disparity impacts exceed target bounds."
    ];
  });

  // Keep insights updated when model changes
  useEffect(() => {
    const stored = localStorage.getItem('fairlens_results');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.models && parsed.models[selectedModel]) {
          setInsights(parsed.models[selectedModel].insights);
        }
      } catch (e) {}
    }
  }, [selectedModel]);

  const handleSimulation = (params) => {
    // Simulate changing metrics based on params
    const newBias = Math.max(0.02, metrics.biasScore - (params.excludeSensitive ? 0.1 : 0.05));
    const newFairness = Math.min(98, metrics.fairnessScore + (params.excludeSensitive ? 15 : 8));
    const newAcc = metrics.accuracy - (params.excludeSensitive ? 3.5 : 1.2);

    setAllModelMetrics({
      ...allModelMetrics,
      [selectedModel]: {
        biasScore: newBias,
        accuracy: newAcc,
        fairnessScore: newFairness,
        ethicalRisk: newBias < 0.05 ? 'Low' : 'Medium',
      }
    });

    setInsights([
      `Scenario applied: Parameters updated for ${selectedModel}.`,
      "Bias metrics optimized following the what-if simulation pipeline.",
      "Model accuracy experienced a minor trade-off drop of 1-3%."
    ]);
  };

  // Mock Chart Data
  const groupData = [
    { name: 'Group A (Privileged)', accepted: 65, rejected: 35 },
    { name: 'Group B (Unprivileged)', accepted: 47, rejected: 53 },
  ];

  const distData = [
    { name: 'Privileged', value: 600 },
    { name: 'Unprivileged', value: 300 },
  ];

  const trendData = [
    { name: 'v1.0', accuracy: 88, fairness: 60 },
    { name: 'v1.1', accuracy: 86, fairness: 72 },
    { name: 'v1.2', accuracy: 85, fairness: 75 },
  ];

  const getRiskColor = (risk) => {
    if (risk === 'Low') return 'border-l-green-500 text-green-400';
    if (risk === 'Medium') return 'border-l-yellow-500 text-yellow-400';
    return 'border-l-red-500 text-red-400';
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
            Ethics & Bias Overview
          </h2>
          <p className="text-white/60">Real-time metrics tracking model governance health.</p>
        </div>

        <div className="flex items-center gap-3">
          <label className="text-sm text-white/60 font-medium">Target Model:</label>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-primary text-sm text-white font-medium cursor-pointer"
          >
            <option value="Logistic Regression" className="bg-darkbg text-white">Logistic Regression</option>
            <option value="Random Forest" className="bg-darkbg text-white">Random Forest</option>
            <option value="Decision Tree" className="bg-darkbg text-white">Decision Tree</option>
          </select>
        </div>
      </header>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <MetricCard 
          title="Bias Score" 
          value={metrics.biasScore} 
          icon={ShieldOff} 
          colorClass="border-l-primary" 
        />
        <MetricCard 
          title="Accuracy" 
          value={metrics.accuracy} 
          icon={Brain} 
          colorClass="border-l-accent" 
          isPercentage={true} 
          delay={0.1} 
        />
        <MetricCard 
          title="Fairness Score" 
          value={metrics.fairnessScore} 
          icon={Heart} 
          colorClass="border-l-highlight" 
          isPercentage={true} 
          delay={0.2} 
        />
        <MetricCard 
          title="Ethical Risk" 
          value={metrics.ethicalRisk} 
          icon={AlertTriangle} 
          colorClass={getRiskColor(metrics.ethicalRisk)} 
          delay={0.3} 
        />
        <MetricCard 
          title="Data Health" 
          value={metrics.healthScore} 
          icon={ShieldCheck} 
          colorClass="border-l-green-500" 
          isPercentage={true} 
          delay={0.4} 
        />
      </div>

      {/* Charts & Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-6 rounded-2xl">
          <h3 className="text-xl font-bold mb-4">Decision Outcome Disparity</h3>
          <GroupComparisonChart data={groupData} dataKey1="accepted" dataKey2="rejected" />
        </div>

        <div className="h-full">
          <BiasPlayground onSimulate={handleSimulation} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-xl font-bold mb-4">Sensitive Feature Distribution</h3>
          <DistributionPieChart data={distData} />
        </div>

        <div className="glass p-6 rounded-2xl">
          <h3 className="text-xl font-bold mb-4">Fairness vs Accuracy Trend</h3>
          <TrendLineChart data={trendData} />
        </div>

        <div className="h-full">
          <InsightsPanel insights={insights} />
        </div>
      </div>

      <ChatAssistant />
    </div>
  );
};

export default Dashboard;

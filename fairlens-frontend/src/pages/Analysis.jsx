import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Eye, ShieldOff, Fingerprint } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

import { useState } from 'react';

const Analysis = () => {
  const [shapData] = useState(() => {
    const stored = localStorage.getItem('fairlens_results');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.featureImportance) {
          return Object.keys(parsed.featureImportance).map(key => ({
            feature: key,
            importance: parseFloat(parsed.featureImportance[key].toFixed(3))
          })).sort((a, b) => b.importance - a.importance);
        }
      } catch (e) {}
    }
    return [
      { feature: 'Credit History', importance: 0.38 },
      { feature: 'Age', importance: 0.24 },
      { feature: 'Income Level', importance: 0.18 },
      { feature: 'Employment Length', importance: 0.12 },
      { feature: 'Sensitive Attribute', importance: 0.08 }
    ];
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
        <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <Eye className="text-primary" /> Explainable AI & Root Cause
        </h2>
        <p className="text-white/60">Deconstruct model logic using SHAP feature contributions.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-6 rounded-2xl">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Fingerprint className="text-accent" /> Global Feature Importance (SHAP)
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                layout="vertical" 
                data={shapData}
                margin={{ top: 5, right: 10, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#ffffff50" axisLine={false} tickLine={false} />
                <YAxis dataKey="feature" type="category" stroke="#ffffff50" axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }} 
                  contentStyle={{ backgroundColor: '#1E293B', border: 'none', borderRadius: '12px' }}
                />
                <Bar dataKey="importance" fill="#6C63FF" radius={[0, 4, 4, 0]} animationDuration={2000} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <ShieldOff className="text-highlight" /> Bias Drivers
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                <span className="text-xs font-medium text-highlight block mb-1">HIGH CORRELATION</span>
                <p className="text-sm font-semibold">Credit History vs Protected Attribute</p>
                <p className="text-xs text-white/60 mt-1">Exhibits proxy-bias characteristics.</p>
              </div>
              
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                <span className="text-xs font-medium text-accent block mb-1">LOW DIVERSITY</span>
                <p className="text-sm font-semibold">Under-represented class distribution</p>
                <p className="text-xs text-white/60 mt-1">Minority groups comprise &lt; 15% of training rows.</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 bg-highlight/10 border border-highlight/20 rounded-xl text-sm text-highlight font-medium text-center mt-4">
            Action Required: Run mitigation module
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Analysis;

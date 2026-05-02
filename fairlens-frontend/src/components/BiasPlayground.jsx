import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sliders, ToggleLeft, Zap } from 'lucide-react';

const BiasPlayground = ({ onSimulate }) => {
  const [threshold, setThreshold] = useState(0.5);
  const [excludeSensitive, setExcludeSensitive] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulate = () => {
    setIsSimulating(true);
    // Simulate network delay
    setTimeout(() => {
      onSimulate({ threshold, excludeSensitive });
      setIsSimulating(false);
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass p-6 rounded-2xl flex flex-col h-full border border-primary/20"
    >
      <div className="flex items-center gap-3 mb-6">
        <Sliders className="text-primary w-6 h-6" />
        <h3 className="text-xl font-bold">Scenario Simulation</h3>
      </div>

      <div className="space-y-6 flex-1">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-white/80">Decision Threshold</label>
            <span className="text-accent font-bold">{threshold}</span>
          </div>
          <input 
            type="range" 
            min="0" max="1" step="0.05"
            value={threshold}
            onChange={(e) => setThreshold(parseFloat(e.target.value))}
            className="w-full accent-primary h-2 bg-white/10 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-xs text-white/50 mt-2">Adjusting the threshold affects precision vs recall tradeoffs across groups.</p>
        </div>

        <div className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center justify-between">
          <div>
            <h4 className="font-medium text-sm">Exclude Sensitive Attribute</h4>
            <p className="text-xs text-white/50 mt-1">Train model completely blind to protected class</p>
          </div>
          <button 
            onClick={() => setExcludeSensitive(!excludeSensitive)}
            className={`transition-colors duration-300 ${excludeSensitive ? 'text-primary' : 'text-white/30'}`}
          >
            <ToggleLeft size={32} className={`transform ${excludeSensitive ? 'rotate-180' : ''} transition-transform duration-300`} />
          </button>
        </div>
      </div>

      <button 
        onClick={handleSimulate}
        disabled={isSimulating}
        className="w-full mt-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-medium py-3 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group overflow-hidden relative"
      >
        {/* Button Ripple Effect */}
        <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
        {isSimulating ? (
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
            <Zap size={20} />
          </motion.div>
        ) : (
          <>
            <Zap size={20} /> Simulate "What-If"
          </>
        )}
      </button>
    </motion.div>
  );
};

export default BiasPlayground;

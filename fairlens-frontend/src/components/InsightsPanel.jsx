import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, ChevronRight } from 'lucide-react';

const TypewriterText = ({ text }) => {
  const [displayText, setDisplayText] = useState('');
  
  useEffect(() => {
    setDisplayText('');
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayText(text.substring(0, i + 1));
      i++;
      if (i === text.length) {
        clearInterval(intervalId);
      }
    }, 20); // Typing speed
    
    return () => clearInterval(intervalId);
  }, [text]);

  return <span>{displayText}</span>;
};

const InsightsPanel = ({ insights }) => {
  return (
    <div className="glass p-6 rounded-2xl border-l-4 border-l-highlight h-full flex flex-col relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Lightbulb size={100} />
      </div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="p-2 bg-highlight/20 rounded-lg">
          <Lightbulb className="text-highlight w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold">AI Insights & Root Cause</h3>
      </div>

      <div className="space-y-4 flex-1 relative z-10">
        {insights.map((insight, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.2 }}
            className="flex gap-3 bg-white/5 p-4 rounded-xl border border-white/5 hover:border-highlight/30 transition-colors"
          >
            <ChevronRight className="text-highlight shrink-0 mt-0.5" size={18} />
            <p className="text-sm leading-relaxed text-white/90">
              <TypewriterText text={insight} />
            </p>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-white/10 relative z-10">
        <p className="text-xs text-white/50 flex items-center justify-between">
          <span>Analysis generated via SHAP & AIF360</span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Real-time
          </span>
        </p>
      </div>
    </div>
  );
};

export default InsightsPanel;

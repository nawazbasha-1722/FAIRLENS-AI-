import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const MetricCard = ({ title, value, subtitle, icon: Icon, colorClass, delay = 0, isPercentage = false }) => {
  const [displayValue, setDisplayValue] = useState(0);

  // Animate counter
  useEffect(() => {
    const duration = 1500; // 1.5 seconds
    const steps = 60;
    const stepTime = Math.abs(Math.floor(duration / steps));
    const target = parseFloat(value);
    
    let current = 0;
    const increment = target / steps;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setDisplayValue(target);
        clearInterval(timer);
      } else {
        setDisplayValue(current);
      }
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [value]);

  const formatValue = (val) => {
    if (typeof value === 'string' && isNaN(value)) return value; // string text like "High Risk"
    return isPercentage ? `${val.toFixed(1)}%` : val.toFixed(2);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5, scale: 1.02 }}
      className={`glass p-6 rounded-2xl border-l-4 ${colorClass} relative overflow-hidden group`}
    >
      <div className="absolute -right-6 -top-6 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:rotate-12 duration-500">
        <Icon size={120} />
      </div>
      
      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-white/60 text-sm font-medium mb-2">{title}</p>
          <h3 className="text-4xl font-bold tracking-tight">
            {typeof value === 'string' && isNaN(value) ? value : formatValue(displayValue)}
          </h3>
          {subtitle && (
            <p className="text-sm mt-2 font-medium opacity-80">{subtitle}</p>
          )}
        </div>
        <div className={`p-3 rounded-xl bg-white/5 backdrop-blur-md`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  );
};

export default MetricCard;

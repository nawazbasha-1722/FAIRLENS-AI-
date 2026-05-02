import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card Component with Glassmorphism Effect
 */
export const Card = ({ 
  children, 
  className = '', 
  hover = true,
  gradient = false,
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      whileHover={hover ? { y: -5, boxShadow: '0 20px 40px rgba(108, 99, 255, 0.2)' } : {}}
      className={`glass rounded-2xl p-6 border border-gray-700/50 ${
        gradient ? 'bg-gradient-to-br from-deepPurple/10 to-neonBlue/10' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Metric Tile Component
 */
export const MetricTile = ({ 
  title, 
  value, 
  unit = '', 
  icon: Icon,
  color = 'purple',
  trend = null,
  delay = 0 
}) => {
  const colorMap = {
    purple: 'from-deepPurple to-softPink',
    blue: 'from-neonBlue to-deepPurple',
    green: 'from-accentGreen to-neonBlue',
    red: 'from-biasRed to-softPink',
  };

  return (
    <Card delay={delay} hover className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        {Icon && <Icon size={80} className="absolute -top-10 -right-10 text-white" />}
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-400 font-medium">{title}</p>
          {Icon && (
            <div className={`p-2 rounded-lg bg-gradient-to-r ${colorMap[color]}`}>
              <Icon size={20} className="text-white" />
            </div>
          )}
        </div>

        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-bold text-white">{value}</h3>
          <span className="text-sm text-gray-400">{unit}</span>
        </div>

        {trend && (
          <div className={`text-xs mt-2 ${trend > 0 ? 'text-red-400' : 'text-green-400'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last run
          </div>
        )}
      </div>
    </Card>
  );
};

/**
 * Loading Spinner Component
 */
export const Spinner = ({ 
  size = 'md', 
  text = 'Loading...',
  variant = 'primary' 
}) => {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className={`${sizeMap[size]} border-4 border-gray-700 border-t-deepPurple rounded-full`}
      />
      {text && <p className="text-sm text-gray-400">{text}</p>}
    </div>
  );
};

/**
 * Button Component
 */
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  className = '',
  icon: Icon,
  ...props
}) => {
  const variants = {
    primary: 'bg-gradient-primary hover:shadow-lg hover:shadow-deepPurple/50',
    secondary: 'bg-gradient-secondary hover:shadow-lg hover:shadow-softPink/50',
    outline: 'border border-deepPurple text-deepPurple hover:bg-deepPurple/10',
    ghost: 'text-gray-300 hover:text-white hover:bg-gray-800/50',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      disabled={disabled || loading}
      onClick={onClick}
      className={`
        flex items-center gap-2 rounded-lg font-semibold
        transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}
    >
      {loading && <Spinner size="sm" text="" />}
      {Icon && <Icon size={20} />}
      {children}
    </motion.button>
  );
};

/**
 * Progress Bar Component
 */
export const ProgressBar = ({ 
  value = 0, 
  max = 100, 
  color = 'purple',
  animated = true,
  label = ''
}) => {
  const colorMap = {
    purple: 'from-deepPurple to-softPink',
    green: 'from-accentGreen to-neonBlue',
    blue: 'from-neonBlue to-deepPurple',
    red: 'from-biasRed to-softPink',
  };

  const percentage = (value / max) * 100;

  return (
    <div>
      {label && <p className="text-xs text-gray-400 mb-2">{label}</p>}
      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`h-full bg-gradient-to-r ${colorMap[color]} ${
            animated ? 'animate-pulse-glow' : ''
          }`}
        />
      </div>
    </div>
  );
};

/**
 * Badge Component
 */
export const Badge = ({ 
  children, 
  variant = 'default',
  size = 'sm',
  icon: Icon
}) => {
  const variants = {
    default: 'bg-gray-800 text-gray-200',
    success: 'bg-accentGreen/20 text-accentGreen',
    warning: 'bg-yellow-500/20 text-yellow-400',
    danger: 'bg-biasRed/20 text-biasRed',
    info: 'bg-neonBlue/20 text-neonBlue',
  };

  return (
    <span className={`
      inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium
      ${variants[variant]}
    `}>
      {Icon && <Icon size={14} />}
      {children}
    </span>
  );
};

/**
 * Alert Component
 */
export const Alert = ({ 
  variant = 'info', 
  title,
  children, 
  closable = false,
  onClose
}) => {
  const [visible, setVisible] = React.useState(true);

  const variants = {
    info: { bg: 'bg-neonBlue/10', border: 'border-neonBlue/50', text: 'text-neonBlue' },
    success: { bg: 'bg-accentGreen/10', border: 'border-accentGreen/50', text: 'text-accentGreen' },
    warning: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/50', text: 'text-yellow-400' },
    error: { bg: 'bg-biasRed/10', border: 'border-biasRed/50', text: 'text-biasRed' },
  };

  const style = variants[variant];

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${style.bg} border ${style.border} rounded-lg p-4`}
    >
      <div className="flex items-start justify-between">
        <div>
          {title && <p className={`font-semibold ${style.text}`}>{title}</p>}
          <p className={`text-sm mt-1 ${style.text}`}>{children}</p>
        </div>
        {closable && (
          <button
            onClick={() => {
              setVisible(false);
              onClose?.();
            }}
            className="text-gray-400 hover:text-white"
          >
            ×
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default {
  Card,
  MetricTile,
  Spinner,
  Button,
  ProgressBar,
  Badge,
  Alert,
};

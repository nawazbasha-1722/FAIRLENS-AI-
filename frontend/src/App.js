 import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Toaster from 'react-hot-toast/headless';
import toast from 'react-hot-toast';
import { Menu, X, Home, Upload, Brain, AlertTriangle, Scale, BookOpen } from 'lucide-react';

// Import components
import ErrorBoundary from './components/ErrorBoundary';
import Dashboard from './components/Dashboard';
import DataUpload from './components/DataUpload';
import ModelTraining from './components/ModelTraining';
import BiasDetection from './components/BiasDetection';
import EthicsEvaluation from './components/EthicsEvaluation';
import BiasMitigation from './components/BiasMitigation';
import ReportGeneration from './components/ReportGeneration';

import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sessionData, setSessionData] = useState({
    dataUploaded: false,
    dataPreprocessed: false,
    modelTrained: false,
    biasDetected: false,
    ethicsEvaluated: false,
    reportGenerated: false
  });

  const updateSessionData = (updates) => {
    setSessionData(prev => ({ ...prev, ...updates }));
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, disabled: false },
    { id: 'upload', label: 'Upload Data', icon: Upload, disabled: false },
    { id: 'train', label: 'Train Model', icon: Brain, disabled: !sessionData.dataPreprocessed },
    { id: 'detect', label: 'Detect Bias', icon: AlertTriangle, disabled: !sessionData.modelTrained },
    { id: 'evaluate', label: 'Ethics Check', icon: Scale, disabled: !sessionData.biasDetected },
    { id: 'mitigate', label: 'Mitigate', icon: Brain, disabled: !sessionData.dataPreprocessed },
    { id: 'report', label: 'Report', icon: BookOpen, disabled: !sessionData.ethicsEvaluated },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard sessionData={sessionData} />;
      case 'upload':
        return <DataUpload updateSession={updateSessionData} />;
      case 'train':
        return <ModelTraining sessionData={sessionData} updateSession={updateSessionData} />;
      case 'detect':
        return <BiasDetection sessionData={sessionData} updateSession={updateSessionData} />;
      case 'evaluate':
        return <EthicsEvaluation sessionData={sessionData} updateSession={updateSessionData} />;
      case 'mitigate':
        return <BiasMitigation sessionData={sessionData} updateSession={updateSessionData} />;
      case 'report':
        return <ReportGeneration sessionData={sessionData} />;
      default:
        return <Dashboard sessionData={sessionData} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-darkBg text-gray-100 flex overflow-hidden">
        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-64 glass border-r border-gray-700 shadow-2xl"
            >
              <div className="p-6">
                {/* Logo */}
                <motion.div
                  className="flex items-center gap-3 mb-8"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                    <AlertTriangle size={24} className="text-white" />
                  </div>
                  <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                    BiasSense
                  </h1>
                </motion.div>

                {/* Navigation Items */}
                <nav className="space-y-2">
                  {navItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    
                    return (
                      <motion.button
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        onClick={() => !item.disabled && setActiveTab(item.id)}
                        disabled={item.disabled}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                          isActive
                            ? 'bg-gradient-primary text-white shadow-lg shadow-purple-500/50'
                            : 'hover:bg-gray-800 text-gray-300'
                        } ${item.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                        whileHover={!item.disabled ? { x: 5 } : {}}
                        whileTap={!item.disabled ? { scale: 0.98 } : {}}
                      >
                        <Icon size={20} />
                        <span className="font-medium">{item.label}</span>
                      </motion.button>
                    );
                  })}
                </nav>

                {/* Progress Indicator */}
                <div className="mt-8 pt-6 border-t border-gray-700">
                  <p className="text-sm text-gray-400 mb-4">Progress</p>
                  <div className="space-y-2">
                    {['Upload', 'Train', 'Detect', 'Evaluate'].map((step) => (
                      <div key={step} className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            sessionData[step.toLowerCase() + 'Uploaded' || 
                                        step.toLowerCase() + 'Trained' ||
                                        step.toLowerCase() + 'Detected' ||
                                        step.toLowerCase() + 'Evaluated']
                              ? 'bg-green-400'
                              : 'bg-gray-600'
                          }`}
                        />
                        <span className="text-xs text-gray-400">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Navigation Bar */}
          <motion.header
            className="glass border-b border-gray-700 px-6 py-4 flex items-center justify-between"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <div className="flex items-center gap-4">
              <motion.div
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-primary/20 border border-deepPurple/50"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-3 h-3 rounded-full bg-accentGreen animate-pulse" />
                <span className="text-sm font-medium">System Active</span>
              </motion.div>
            </div>
          </motion.header>

          {/* Content Area */}
          <main className="flex-1 overflow-auto">
            <div className="p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>

          {/* Footer */}
          <motion.footer
            className="glass border-t border-gray-700 px-6 py-4 text-center text-sm text-gray-500"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <p>
              🔬 AI Ethics & Bias Detection System v1.0.0 | Made with ❤️ for Ethical AI
            </p>
          </motion.footer>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;

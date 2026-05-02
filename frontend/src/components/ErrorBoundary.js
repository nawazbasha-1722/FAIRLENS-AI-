import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Alert, Button } from './UIComponents';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) { return { hasError: true }; }
  componentDidCatch(error, errorInfo) { console.error('Error:', error, errorInfo); this.setState({ error, errorInfo }); }
  handleReset = () => { this.setState({ hasError: false, error: null, errorInfo: null }); window.location.reload(); };

  render() {
    if (this.state.hasError) {
      return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center min-h-screen bg-darkBg p-4">
          <div className="w-full max-w-md space-y-6">
            <div className="flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-risk flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
            </div>
            <Alert variant="danger" title="Oops! Something went wrong">
              <p className="text-gray-300 mb-4">Application error. Please reload.</p>
              {this.state.error && (
                <motion.details initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-3 bg-black/30 rounded-lg">
                  <summary className="text-white cursor-pointer">Error Details</summary>
                  <pre className="text-xs text-gray-300 overflow-auto max-h-32">{this.state.error.toString()}</pre>
                </motion.details>
              )}
            </Alert>
            <Button onClick={this.handleReset} className="w-full bg-gradient-primary">
              <RefreshCw className="w-5 h-5 mr-2" />
              Reload
            </Button>
          </div>
        </motion.div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;

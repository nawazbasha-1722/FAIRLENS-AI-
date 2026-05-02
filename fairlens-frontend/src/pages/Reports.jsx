import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, Shield, ChevronRight } from 'lucide-react';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const Reports = () => {
  const [reports, setReports] = useState([
    { id: 'REP-001', date: '2026-04-25', model: 'Random Forest (v1.2)', biasScore: 0.04, risk: 'Low' },
    { id: 'REP-002', date: '2026-04-24', model: 'Decision Tree (v1.1)', biasScore: 0.12, risk: 'Medium' },
    { id: 'REP-003', date: '2026-04-20', model: 'Logistic Regression (v1.0)', biasScore: 0.22, risk: 'High' }
  ]);

  const getRiskBadgeColor = (risk) => {
    if (risk === 'Low') return 'bg-green-500/20 text-green-400 border-green-500/30';
    if (risk === 'Medium') return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
    return 'bg-red-500/20 text-red-400 border-red-500/30';
  };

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
          <FileText className="text-primary" /> Audit Reports & Versioning
        </h2>
        <p className="text-white/60">Maintain transparency with a complete governance log.</p>
      </header>

      <div className="glass rounded-2xl overflow-hidden border border-white/10">
        <div className="p-6 border-b border-white/10 bg-white/5 flex items-center justify-between">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Shield size={20} className="text-accent" /> Audit History
          </h3>
          <span className="text-xs text-white/50">3 versions tracked</span>
        </div>

        <div className="divide-y divide-white/5">
          {reports.map((report, index) => (
            <motion.div 
              key={report.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-white/5 transition-colors gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white/5 text-white/60">
                  <Calendar size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg">{report.model}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${getRiskBadgeColor(report.risk)}`}>
                      {report.risk}
                    </span>
                  </div>
                  <p className="text-sm text-white/50 mt-1">ID: {report.id} • Analyzed on {report.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 self-end md:self-auto">
                <div className="text-right">
                  <span className="text-xs text-white/50 block">Bias Score</span>
                  <span className="text-xl font-bold text-white">{report.biasScore}</span>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-primary hover:text-white transition-all border border-white/10 hover:border-primary rounded-xl text-sm">
                  <Download size={16} /> Download
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Reports;

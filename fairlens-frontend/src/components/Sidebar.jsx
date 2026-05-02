import { LayoutDashboard, FileText, Settings, LogOut, ShieldAlert, UploadCloud, Activity, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { path: '/', name: 'Dashboard', icon: LayoutDashboard },
    { path: '/upload', name: 'Upload Data', icon: UploadCloud },
    { path: '/analysis', name: 'Analysis & XAI', icon: Activity },
    { path: '/mitigation', name: 'Mitigation', icon: ShieldCheck },
    { path: '/reports', name: 'Reports', icon: FileText },
    { path: '/settings', name: 'Settings', icon: Settings },
  ];

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="glass h-full flex flex-col border-r border-white/10 relative z-20"
    >
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-8 bg-darkcard border border-white/10 rounded-full p-1 text-white hover:text-primary transition-colors z-30"
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      <div className={`p-6 flex items-center gap-3 ${isCollapsed ? 'justify-center' : ''}`}>
        <ShieldAlert className="text-primary w-8 h-8 flex-shrink-0" />
        <AnimatePresence>
          {!isCollapsed && (
            <motion.h1 
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent whitespace-nowrap overflow-hidden"
            >
              FairLens
            </motion.h1>
          )}
        </AnimatePresence>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-8 overflow-y-auto overflow-x-hidden no-scrollbar">
        {navItems.map((item) => (
          <NavLink 
            key={item.name}
            to={item.path} 
            className={({isActive}) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative overflow-hidden group ${isActive ? 'text-primary bg-primary/10' : 'hover:bg-white/5 text-white/70 hover:text-white'}`}
          >
            {({isActive}) => (
              <>
                {isActive && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute inset-0 bg-primary/20 border-l-2 border-primary"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon size={20} className="relative z-10 flex-shrink-0" />
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="relative z-10 whitespace-nowrap font-medium"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button className={`flex items-center gap-3 px-4 py-3 rounded-xl w-full hover:bg-red-500/10 hover:text-red-400 transition-all text-left group ${isCollapsed ? 'justify-center' : ''}`}>
          <LogOut size={20} className="flex-shrink-0" />
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="whitespace-nowrap"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
};

export default Sidebar;

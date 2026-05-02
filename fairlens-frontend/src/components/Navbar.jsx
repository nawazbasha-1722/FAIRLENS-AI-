import { Search, Bell, User, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <header className="h-20 glass border-b border-white/5 flex items-center justify-between px-8 z-10 sticky top-0">
      <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-2 w-96 focus-within:border-primary transition-colors">
        <Search className="text-white/40 w-5 h-5 mr-3" />
        <input 
          type="text" 
          placeholder="Search reports, insights, models..." 
          className="bg-transparent border-none outline-none text-sm w-full placeholder-white/40 text-white"
        />
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="text-white/60 hover:text-white transition-colors relative group"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-xs bg-darkbg px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
            Theme
          </span>
        </button>

        <button className="text-white/60 hover:text-white transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-highlight rounded-full animate-ping"></span>
          <span className="absolute top-0 right-0 w-2 h-2 bg-highlight rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 cursor-pointer pl-4 border-l border-white/10">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
            A
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-white/50">Data Auditor</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import Analysis from './pages/Analysis';
import Reports from './pages/Reports';
import Mitigation from './pages/Mitigation';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Login from './pages/Login';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/mitigation" element={<Mitigation />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  // If we are on the login page, don't show Sidebar/Navbar
  const isAuthRoute = window.location.pathname === '/login';

  return (
    <Router>
      {isAuthRoute ? (
        <AnimatedRoutes />
      ) : (
        <div className="flex h-screen bg-darkbg text-white overflow-hidden">
          <Sidebar />
          <div className="flex flex-col flex-1 overflow-hidden relative">
            <Navbar />
            <main className="flex-1 overflow-y-auto p-8 relative z-0">
              <AnimatedRoutes />
            </main>
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;

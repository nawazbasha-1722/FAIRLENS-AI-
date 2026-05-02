import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // In a real app, this would call /api/auth/login
    // For now, we simply navigate to the dashboard
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-darkbg p-4 relative overflow-hidden">
      {/* Background gradients for SaaS look */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-highlight/20 rounded-full blur-[100px]" />
      
      <div className="glass p-8 rounded-3xl w-full max-w-md relative z-10">
        <div className="flex flex-col items-center mb-8">
          <ShieldAlert className="text-primary w-12 h-12 mb-4" />
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            FairLens AI
          </h2>
          <p className="text-white/60 mt-2">Login to access your dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm text-white/70 mb-1">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-darkbg border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
              placeholder="admin@fairlens.ai"
            />
          </div>
          <div>
            <label className="block text-sm text-white/70 mb-1">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-darkbg border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-primary hover:bg-primary/80 text-white font-medium py-3 rounded-xl transition-all mt-4"
          >
            Sign In
          </button>
        </form>
        
        <p className="text-center text-white/50 text-sm mt-6">
          Don't have an account? <span className="text-accent cursor-pointer hover:underline">Register here</span>
        </p>
      </div>
    </div>
  );
};

export default Login;

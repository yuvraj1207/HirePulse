import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, AlertCircle, Star, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email);
      navigate('/dashboard');
    } else {
      setError('Please enter both email and password.');
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex items-center justify-center p-6 relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-primary-container opacity-20 blur-[120px]"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] rounded-full bg-tertiary-container opacity-30 blur-[100px]"></div>
      </div>

      <motion.main 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[1100px] flex flex-col md:flex-row items-stretch bg-surface-container-lowest rounded-xl shadow-[0_20px_40px_rgba(17,48,105,0.06)] overflow-hidden"
      >
        {/* Left Side: Login Form */}
        <div className="flex-1 p-10 md:p-16 flex flex-col justify-center">
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-on-primary">
                <BarChart3 className="w-6 h-6 fill-current" />
              </div>
              <span className="text-xl font-extrabold tracking-tighter text-on-surface">Pipeline Velocity</span>
            </div>
            <h1 className="text-3xl font-bold text-on-surface tracking-tight mb-2">Welcome back</h1>
            <p className="text-on-surface-variant text-sm font-medium">Please enter your executive credentials to access the analytics workspace.</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6 p-4 bg-error-container/20 rounded-lg flex items-start gap-3 border border-error-container/30"
            >
              <AlertCircle className="text-error w-5 h-5 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-on-error-container">Authentication Failed</p>
                <p className="text-on-error-container/80">{error}</p>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2" htmlFor="email">Business Email</label>
              <div className="relative">
                <input
                  className="w-full px-4 py-3 bg-surface-container-low rounded-lg border-none ring-1 ring-outline-variant/15 focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all duration-200 outline-none placeholder:text-outline/60 text-on-surface font-medium"
                  id="email"
                  placeholder="name@company.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-outline/40 w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-on-surface-variant uppercase tracking-wider" htmlFor="password">Security Key</label>
                <a className="text-xs font-semibold text-primary hover:text-primary-dim transition-colors" href="#">Forgot password?</a>
              </div>
              <div className="relative">
                <input
                  className="w-full px-4 py-3 bg-surface-container-low rounded-lg border-none ring-1 ring-outline-variant/15 focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all duration-200 outline-none placeholder:text-outline/60 text-on-surface font-medium"
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-outline/40 w-5 h-5" />
              </div>
            </div>
            <div className="flex items-center">
              <input className="w-4 h-4 rounded text-primary focus:ring-primary bg-surface-container-low border-outline-variant/30" id="remember" type="checkbox" />
              <label className="ml-2 text-sm text-on-surface-variant font-medium cursor-pointer" htmlFor="remember">Stay signed in for 30 days</label>
            </div>
            <button
              className="w-full bg-gradient-to-br from-primary to-primary-dim text-on-primary font-bold py-4 rounded-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98] transition-all duration-200"
              type="submit"
            >
              Sign In
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-outline-variant/10 text-center">
            <p className="text-sm text-on-surface-variant">
              New to the platform? 
              <Link to="/signup" className="text-primary font-bold hover:underline underline-offset-4 ml-1">Request Access / Sign Up</Link>
            </p>
          </div>
        </div>

        {/* Right Side: Visual Narrative */}
        <div className="hidden md:flex flex-1 relative bg-surface-container-low overflow-hidden">
          <img
            alt="Dashboard Visualization"
            className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-multiply grayscale"
            src="https://images.unsplash.com/photo-1551288049-bbda38a5f85d?auto=format&fit=crop&q=80&w=1000"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-on-background via-on-background/40 to-transparent"></div>
          
          <div className="relative h-full w-full p-12 flex flex-col justify-end text-white">
            <div className="glass-effect p-8 rounded-xl border border-white/10 max-w-sm">
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-headline italic text-lg leading-snug mb-6 text-on-background">
                "Pipeline Velocity transformed how we track sales health. It’s not just a dashboard; it’s our central nervous system."
              </p>
              <div className="flex items-center gap-3">
                <img
                  alt="Marcus Thorne"
                  className="w-10 h-10 rounded-full border-2 border-primary/30"
                  src="https://i.pravatar.cc/150?u=marcus"
                />
                <div>
                  <p className="text-sm font-bold text-on-background">Marcus Thorne</p>
                  <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">VP of Revenue Operations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.main>

      <footer className="fixed bottom-8 w-full left-0 flex justify-center gap-8 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant/60">
        <a className="hover:text-primary transition-colors" href="#">Security</a>
        <a className="hover:text-primary transition-colors" href="#">Privacy</a>
        <a className="hover:text-primary transition-colors" href="#">Status</a>
        <span className="">© 2024 Pipeline Velocity</span>
      </footer>
    </div>
  );
}

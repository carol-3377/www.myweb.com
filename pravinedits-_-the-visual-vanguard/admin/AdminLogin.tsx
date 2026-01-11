
import React, { useState } from 'react';
import { Shield, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface AdminLoginProps {
  onLogin: (password: string) => boolean;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onLogin(password);
    if (!success) {
      setError(true);
      // Reset error after animation
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 selection:bg-indigo-500 selection:text-white font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-indigo-600/10 text-indigo-500 mb-8 border border-indigo-500/20 shadow-2xl shadow-indigo-500/10">
            <Shield size={40} />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2">RESTRICTED ACCESS</h1>
          <p className="text-slate-500 font-medium">Authorized administrative personnel only.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative group">
            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-500 transition-colors">
              <Lock size={22} />
            </div>
            <input
              type="password"
              placeholder="Enter security key"
              className={`w-full bg-slate-900/50 border ${error ? 'border-rose-500 ring-2 ring-rose-500/20' : 'border-slate-800 focus:border-indigo-500'} rounded-3xl py-5 pl-14 pr-6 text-white placeholder-slate-600 outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all text-lg font-medium`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center space-x-2 text-rose-500 text-xs font-black uppercase tracking-[0.2em]"
            >
              <AlertCircle size={14} />
              <span>Identity Verification Failed</span>
            </motion.div>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black py-5 rounded-3xl shadow-2xl shadow-indigo-500/20 flex items-center justify-center space-x-3 transition-all active:scale-95 group"
          >
            <span>Initialize Session</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-16 text-center">
          <p className="text-[10px] font-black text-slate-800 uppercase tracking-[0.6em]">PRAVINEDITS SECURE INFRASTRUCTURE</p>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;

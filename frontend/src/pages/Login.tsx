import React, { useState } from 'react';
import { Utensils, Lock, User as UserIcon, Loader2, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import type { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        username,
        password,
      });
      onLogin(response.data);
    } catch (err: unknown) {
      const error = err as any;
      if (error.response) {
        // The server responded with a status code outside of the range of 2xx
        setError(error.response.data?.error || `Server Error: ${error.response.status}`);
      } else if (error.request) {
        // The request was made but no response was received
        setError('Network Error: Could not reach the server. Please ensure the backend is running.');
      } else {
        // Something happened in setting up the request
        setError(`Error: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px]" />

      <div className="bg-white/5 backdrop-blur-xl w-full max-w-md rounded-[2.5rem] shadow-2xl border border-white/10 overflow-hidden relative z-10">
        <div className="p-10 text-center">
          <div className="w-20 h-20 bg-gradient-to-tr from-indigo-600 to-indigo-400 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-indigo-500/20 rotate-3">
            <Utensils className="text-white w-10 h-10" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Canteen CMS</h1>
          <p className="text-slate-400 font-medium mt-2">Welcome back! Please sign in.</p>
        </div>

        <form onSubmit={handleSubmit} className="px-10 pb-10 space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl text-sm font-bold flex items-center gap-3 animate-shake">
               <ShieldCheck size={18} /> {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Username</label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input
                type="text"
                required
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-medium"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input
                type="password"
                required
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-slate-600 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all font-medium"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-4 px-4 rounded-2xl shadow-xl shadow-indigo-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 group"
          >
            {loading ? (
              <Loader2 className="animate-spin w-5 h-5" />
            ) : (
              <>
                Sign In <ShieldCheck className="group-hover:translate-x-1 transition-transform" size={20} />
              </>
            )}
          </button>

          <div className="pt-4 flex flex-col items-center gap-2">
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Demo Credentials</p>
            <div className="flex gap-4">
               <span className="text-xs text-slate-400 font-bold bg-white/5 px-3 py-1 rounded-full border border-white/5">admin / admin123</span>
               <span className="text-xs text-slate-400 font-bold bg-white/5 px-3 py-1 rounded-full border border-white/5">cashier / cashier123</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

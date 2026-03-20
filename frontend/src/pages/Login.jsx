import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('worker');

  const handleLogin = (e) => {
    e.preventDefault();
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/10 blur-3xl rounded-full"></div>

      <div className="glass-effect p-8 w-full max-w-md relative z-10 animate-in fade-in duration-700 slide-in-from-bottom-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-brand to-orange-400 flex items-center justify-center mb-4 shadow-lg shadow-brand/20">
            <ShieldAlert className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">GigCover</h1>
          <p className="text-gray-400 text-sm mt-1">Secure your gig income today</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="text-sm font-medium text-gray-300 block mb-1.5">Phone Number / Email</label>
            <input 
              type="text" 
              defaultValue="rahul.das@example.com"
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-300 block mb-1.5">Password</label>
            <input 
              type="password" 
              defaultValue="password"
              className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-all"
            />
          </div>

          <div className="flex items-center gap-4 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="role" 
                value="worker" 
                checked={role === 'worker'} 
                onChange={() => setRole('worker')}
                className="text-brand focus:ring-brand max-w-4"
              />
              <span className="text-sm text-gray-300">Delivery Partner</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="role" 
                value="admin" 
                checked={role === 'admin'} 
                onChange={() => setRole('admin')}
                className="text-brand focus:ring-brand max-w-4"
              />
              <span className="text-sm text-gray-300">Admin</span>
            </label>
          </div>

          <button 
            type="submit" 
            className="w-full bg-brand hover:bg-orange-600 text-white font-medium py-2.5 rounded-lg transition-all shadow-lg shadow-brand/20 mt-4"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          Don't have an account? <a href="#" className="text-brand hover:underline">Register</a>
        </div>
      </div>
    </div>
  );
}


import React, { useState } from 'react';
import { ShieldAlert, KeyRound, Sparkles, User, ArrowRight } from 'lucide-react';

interface AdminLoginProps {
  onLogin: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Credentials: melaka / Sanara@123
    if (username === 'melaka' && password === 'Sanara@123') {
      onLogin();
    } else {
      setError('Invalid Cosmic Credentials. Entry Denied.');
    }
  };

  return (
    <div className="w-full max-w-lg px-6 reveal-up">
      <div className="bg-[#111115] border border-[#D4AF37]/20 rounded-[48px] p-16 text-center shadow-[0_0_100px_rgba(0,0,0,0.8)] relative overflow-hidden">
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 p-8">
           <Sparkles className="gold-text opacity-20" size={40} />
        </div>
        
        <div className="bg-gradient-to-br from-[#1A102D] to-[#060608] w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto mb-10 border border-[#D4AF37]/30 shadow-2xl rotate-12 group-hover:rotate-0 transition-transform duration-700">
          <ShieldAlert className="gold-text" size={40} />
        </div>
        
        <h2 className="text-4xl font-serif mb-4 text-white">Registry Entry</h2>
        <p className="text-gray-500 mb-12 font-light italic text-lg">Identify yourself to access the Divine Registry.</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative group">
            <User className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-[#D4AF37] transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Oracle Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#060608] border border-[#D4AF37]/10 rounded-3xl pl-16 pr-6 py-6 focus:outline-none focus:border-[#D4AF37] transition-all text-white font-bold tracking-widest placeholder:text-gray-800"
            />
          </div>
          
          <div className="relative group">
            <KeyRound className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-[#D4AF37] transition-colors" size={20} />
            <input 
              type="password"
              placeholder="Sanctum Keyphrase"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#060608] border border-[#D4AF37]/10 rounded-3xl pl-16 pr-6 py-6 focus:outline-none focus:border-[#D4AF37] transition-all text-white font-bold tracking-widest placeholder:text-gray-800"
            />
          </div>
          
          {error && <p className="text-red-500 text-[10px] font-black tracking-[0.3em] uppercase animate-pulse">{error}</p>}
          
          <button 
            type="submit"
            className="w-full bg-[#D4AF37] text-[#060608] py-6 rounded-3xl font-black tracking-[0.4em] text-xs shadow-[0_20px_40px_rgba(212,175,55,0.15)] flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-95 transition-all"
          >
            INITIALIZE UPLINK <ArrowRight size={18} />
          </button>
        </form>
        
        <div className="mt-12 flex items-center justify-center gap-4">
           <div className="h-px w-8 bg-gray-900"></div>
           <p className="text-[10px] text-gray-700 uppercase tracking-[0.5em] font-bold">Encrypted</p>
           <div className="h-px w-8 bg-gray-900"></div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

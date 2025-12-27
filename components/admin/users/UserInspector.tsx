
import React, { useState } from 'react';
import { 
  X, 
  User, 
  Mail, 
  Calendar, 
  Briefcase, 
  Heart, 
  Phone, 
  MapPin, 
  ShieldAlert, 
  KeyRound, 
  CheckCircle,
  ArrowLeft,
  Globe,
  Sparkles,
  Award,
  Fingerprint
} from 'lucide-react';
import { User as UserType } from '../../../types';

interface UserInspectorProps {
  user: UserType;
  onClose: () => void;
  onUpdate: (user: UserType) => void;
}

export const UserInspector: React.FC<UserInspectorProps> = ({ user, onClose, onUpdate }) => {
  const [newPassword, setNewPassword] = useState('');
  const [isResetting, setIsResetting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleResetPassword = () => {
    if (!newPassword) return;
    setIsResetting(true);
    
    // Simulate administrative override
    setTimeout(() => {
      onUpdate({ ...user, password: newPassword });
      setSuccess(true);
      setIsResetting(false);
      setNewPassword('');
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const calculateAge = (birthday: string) => {
    if (!birthday) return 'Age Unknown';
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="fixed inset-0 z-[150] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#0B0B0E] border border-gray-900 rounded-[48px] w-full max-w-4xl max-h-[90vh] overflow-y-auto p-12 relative shadow-[0_0_120px_rgba(0,0,0,1)] animate-reveal-up custom-scrollbar">
        <button 
          onClick={onClose} 
          className="flex items-center gap-3 text-gray-600 hover:text-white mb-10 text-[10px] font-black uppercase tracking-[0.4em] transition-all"
        >
          <ArrowLeft size={16} /> RETURN TO REGISTRY
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Profile Header */}
          <div className="md:col-span-1 space-y-8">
            <div className="text-center">
              <div className="w-40 h-40 rounded-[40px] border-2 border-[#D4AF37]/20 p-2 mx-auto mb-6">
                <img 
                  src={user.profileImageUrl || 'https://via.placeholder.com/150'} 
                  className="w-full h-full object-cover rounded-[32px]"
                  alt={user.name}
                />
              </div>
              <h3 className="text-3xl font-serif text-white">{user.name}</h3>
              <p className="text-xs text-gray-500 mt-2 font-mono uppercase tracking-widest">SOUL ID: {user.id}</p>
              
              <div className="mt-8 flex justify-center gap-4">
                <div className="bg-[#1A102D] border border-[#D4AF37]/20 px-4 py-2 rounded-2xl text-center">
                   <p className="text-[8px] text-gray-500 uppercase tracking-widest mb-1">Aura Points</p>
                   <p className="text-sm font-serif gold-text">{user.auraPoints || 0}</p>
                </div>
                <div className="bg-emerald-950/20 border border-emerald-500/20 px-4 py-2 rounded-2xl text-center">
                   <p className="text-[8px] text-gray-500 uppercase tracking-widest mb-1">Status</p>
                   <p className="text-[10px] font-black uppercase text-emerald-400">{user.isVerified ? 'VERIFIED' : 'PENDING'}</p>
                </div>
              </div>
            </div>

            <section className="bg-black/40 border border-gray-900 rounded-[32px] p-8 space-y-6">
              <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-widest flex items-center gap-3">
                <ShieldAlert size={14} className="text-[#D4AF37]" /> SECURITY PROTOCOL
              </h4>
              <div className="space-y-4">
                <p className="text-[10px] text-gray-500 italic leading-relaxed">
                  Administrative Override: Reset the seeker's keyphrase without requiring their previous validation.
                </p>
                <div className="relative">
                  <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" size={16} />
                  <input 
                    type="text" 
                    placeholder="New Keyphrase" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-black border border-gray-800 rounded-xl pl-12 pr-4 py-3 text-xs text-white focus:border-[#D4AF37] outline-none transition-all"
                  />
                </div>
                <button 
                  onClick={handleResetPassword}
                  disabled={!newPassword || isResetting}
                  className="w-full bg-[#D4AF37] text-black py-3 rounded-xl text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg disabled:opacity-50"
                >
                  {isResetting ? 'REWRITING ARCHIVE...' : 'OVERRIDE KEYPHRASE'}
                </button>
                {success && (
                  <div className="flex items-center gap-2 justify-center text-emerald-400 text-[10px] font-black uppercase tracking-widest animate-pulse">
                    <CheckCircle size={14} /> HARMONY RESTORED
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* User Details */}
          <div className="md:col-span-2 space-y-8">
            <h4 className="text-xl font-serif text-white border-b border-gray-900 pb-4 flex items-center gap-3">
              <Sparkles className="gold-text" size={20} /> Deep Resonance Details
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <DetailItem icon={<Mail size={16}/>} label="Registry Email" value={user.email} />
              <DetailItem icon={<Calendar size={16}/>} label="Earthly Origin" value={`${user.birthday || 'Unknown'} (${calculateAge(user.birthday)})`} />
              <DetailItem icon={<Briefcase size={16}/>} label="Life Calling" value={user.job || 'Seeker'} />
              <DetailItem icon={<Heart size={16}/>} label="Soul Alignment" value={user.maritalStatus || 'Single'} />
              <DetailItem icon={<Phone size={16}/>} label="Vibration Endpoint" value={user.whatsapp || 'No Registry'} />
              <DetailItem icon={<Globe size={16}/>} label="Earth Nation" value={user.country || 'Global'} />
            </div>

            <div className="bg-black/40 border border-gray-900 rounded-[32px] p-8">
              <h5 className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-4 flex items-center gap-3">
                <MapPin size={14} className="text-[#D4AF37]" /> SACRED RESIDENCE
              </h5>
              <p className="text-sm text-gray-300 leading-relaxed italic font-serif">
                {user.address || 'No physical coordinate recorded.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               <div className="bg-black/40 border border-gray-900 rounded-[32px] p-8">
                  <h5 className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-4 flex items-center gap-3">
                    <Award size={14} className="text-purple-400" /> CELESTIAL MILESTONES
                  </h5>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-gray-500">Joined Registry:</span>
                       <span className="text-gray-300">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Original'}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-gray-500">Aura Accumulation:</span>
                       <span className="gold-text font-black">{user.auraPoints || 0} POINTS</span>
                    </div>
                  </div>
               </div>

               <div className="bg-black/40 border border-gray-900 rounded-[32px] p-8 flex items-center justify-center">
                  <div className="text-center">
                    <Fingerprint className="gold-text mx-auto mb-3 opacity-20" size={32} />
                    <p className="text-[10px] text-gray-600 uppercase font-black tracking-widest">Registry Meta</p>
                    <p className="text-[9px] text-gray-700 italic mt-1 uppercase">Vibrating since the Digital Dawn</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DetailItem: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
  <div className="space-y-1">
    <label className="text-[9px] font-black text-gray-700 uppercase tracking-[0.2em] flex items-center gap-2">
      {icon} {label}
    </label>
    <p className="text-sm text-gray-300 font-serif">{value}</p>
  </div>
);

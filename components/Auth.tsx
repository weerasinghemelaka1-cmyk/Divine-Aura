
import React, { useState } from 'react';
import { Mail, Lock, User, Sparkles, ArrowRight, Camera, X, CheckCircle2, AlertCircle, Briefcase, Heart, Globe } from 'lucide-react';
import { User as UserType, SanctumSettings } from '../types';

interface AuthProps {
  users: UserType[];
  settings: SanctumSettings;
  onLogin: (user: UserType) => void;
  onClose: () => void;
}

const Auth: React.FC<AuthProps> = ({ users, settings, onLogin, onClose }) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'verify'>('login');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    birthday: '',
    whatsapp: '',
    address: '',
    country: '',
    job: '',
    maritalStatus: 'Single'
  });
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfileImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    // Simulate Google Login
    setTimeout(() => {
      onLogin({
        id: 'google-' + Date.now(),
        email: 'celestial.visitor@gmail.com',
        name: 'Celestial Visitor',
        birthday: '1995-01-01',
        job: 'Stargazer',
        maritalStatus: 'Single',
        address: 'Digital Ethers',
        country: 'Global',
        whatsapp: '+0000000',
        profileImageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=400',
        auraPoints: 10,
        createdAt: new Date().toISOString(),
        isVerified: true
      });
      setLoading(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (mode === 'signup') {
      if (formData.password !== formData.confirmPassword) {
        setError("Celestial Error: Passwords do not match.");
        setLoading(false);
        return;
      }
      if (users.find(u => u.email.toLowerCase() === formData.email.toLowerCase())) {
        setError("A soul with this email already exists in our sanctuary.");
        setLoading(false);
        return;
      }
      
      setTimeout(() => {
        setMode('verify');
        setLoading(false);
      }, 1500);
    } else if (mode === 'login') {
      setTimeout(() => {
        const foundUser = users.find(u => 
          u.email.toLowerCase() === formData.email.toLowerCase() && 
          u.password === formData.password
        );

        if (!foundUser) {
          // Check for a hardcoded demo user if needed or just error
          if (formData.email === 'user@divine.com' && formData.password === 'user123') {
             onLogin({
                id: 'demo-user',
                email: 'user@divine.com',
                name: 'Celestial Demo',
                birthday: '1990-01-01',
                job: 'Seeker',
                maritalStatus: 'Single',
                address: 'Ancient Sanctum',
                country: 'Cosmos',
                whatsapp: '+0000000',
                profileImageUrl: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&q=80&w=400',
                auraPoints: 50,
                createdAt: new Date().toISOString(),
                isVerified: true
             });
          } else {
            setError("Cosmic Mismatch: Email or Keyphrase is incorrect.");
          }
        } else if (!foundUser.isVerified) {
          setError("Access Denied: Please verify your email via the celestial link sent to your inbox.");
        } else {
          onLogin(foundUser);
        }
        setLoading(false);
      }, 1500);
    }
  };

  const handleSimulateVerify = () => {
    const newUser: UserType = {
      id: 'u-' + Date.now(),
      email: formData.email,
      password: formData.password, // Storing for demo purposes
      name: formData.name,
      birthday: formData.birthday,
      job: formData.job,
      maritalStatus: formData.maritalStatus,
      address: formData.address,
      country: formData.country,
      whatsapp: formData.whatsapp,
      profileImageUrl: profileImage || undefined,
      auraPoints: 0,
      createdAt: new Date().toISOString(),
      isVerified: true
    };
    onLogin(newUser);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-[#111115] border border-gray-900 rounded-[40px] overflow-hidden relative shadow-[0_0_100px_rgba(212,175,55,0.05)]">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white p-2">
          <X size={24} />
        </button>

        <div className="p-8 md:p-12">
          {mode === 'verify' ? (
            <div className="text-center py-10 animate-reveal-up">
              <CheckCircle2 size={64} className="gold-text mx-auto mb-6" />
              <h2 className="text-3xl font-serif mb-4">Verification Sent</h2>
              <p className="text-gray-500 mb-10 max-w-md mx-auto">
                We have sent a celestial link to <span className="text-white font-bold">{formData.email}</span>. 
                You must verify your email before accessing your sanctuary.
              </p>
              <button 
                onClick={handleSimulateVerify}
                className="bg-[#D4AF37] text-black px-12 py-4 rounded-full font-black tracking-[0.3em] text-[10px] hover:scale-105 transition-all"
              >
                SIMULATE VERIFICATION & LOGIN
              </button>
            </div>
          ) : (
            <div className="animate-reveal-up">
              <div className="flex items-center gap-3 mb-8">
                <Sparkles className="gold-text" size={20} />
                <h2 className="text-3xl font-serif">{mode === 'login' ? 'Welcome Back' : 'Create Sanctuary'}</h2>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-900/20 border border-red-500/50 rounded-2xl flex items-center gap-3 text-red-400 text-xs">
                  <AlertCircle size={16} className="shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6 max-h-[65vh] overflow-y-auto pr-2 custom-scrollbar">
                
                {mode === 'login' && settings.enableGoogleLogin && (
                  <div className="mb-8">
                    <button 
                      type="button"
                      onClick={handleGoogleLogin}
                      disabled={loading}
                      className="w-full bg-white/5 border border-white/10 text-white py-4 rounded-2xl font-black tracking-[0.2em] text-[10px] uppercase flex items-center justify-center gap-3 hover:bg-white/10 transition-all group"
                    >
                      <Globe size={18} className="text-cyan-400 group-hover:rotate-12 transition-transform" /> 
                      CELESTIAL LOGIN (GOOGLE)
                    </button>
                    <div className="flex items-center gap-4 my-8 opacity-20">
                      <div className="flex-1 h-px bg-white"></div>
                      <span className="text-[8px] font-black uppercase tracking-[0.5em]">OR VIA KEYPHRASE</span>
                      <div className="flex-1 h-px bg-white"></div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mode === 'signup' && (
                    <>
                      <div className="col-span-full flex flex-col items-center mb-6">
                        <div className="relative group">
                          <div className="w-32 h-32 rounded-full border-2 border-dashed border-gray-800 flex items-center justify-center overflow-hidden bg-gray-900/40">
                            {profileImage ? (
                              <img src={profileImage} className="w-full h-full object-cover" />
                            ) : (
                              <Camera className="text-gray-700" size={32} />
                            )}
                          </div>
                          <label className="absolute bottom-0 right-0 bg-[#D4AF37] text-black p-2 rounded-full cursor-pointer hover:scale-110 transition-transform">
                            <ArrowRight size={16} />
                            <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                          </label>
                        </div>
                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-4">Sacred Portrait (Selfie)</span>
                      </div>
                      
                      <div>
                        <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 block">Name</label>
                        <input required name="name" onChange={handleInputChange} className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="Your Name" />
                      </div>
                      <div>
                        <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 block">Birthday</label>
                        <input required type="date" name="birthday" onChange={handleInputChange} className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" />
                      </div>
                      <div>
                        <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 block">Job / Occupation</label>
                        <input required name="job" onChange={handleInputChange} className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="Your Profession" />
                      </div>
                      <div>
                        <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 block">Marital Status</label>
                        <select name="maritalStatus" onChange={handleInputChange} className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm appearance-none">
                          <option value="Single">Single</option>
                          <option value="Married">Married</option>
                          <option value="In a Relationship">In a Relationship</option>
                          <option value="Engaged">Engaged</option>
                          <option value="Divorced">Divorced</option>
                          <option value="Widowed">Widowed</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 block">WhatsApp</label>
                        <input required name="whatsapp" onChange={handleInputChange} className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="+94XXXXXXXXX" />
                      </div>
                      <div>
                        <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 block">Country</label>
                        <input required name="country" onChange={handleInputChange} className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="Nation" />
                      </div>
                      <div className="col-span-full">
                        <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 block">Address</label>
                        <input required name="address" onChange={handleInputChange} className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="Current Residence" />
                      </div>
                    </>
                  )}
                  
                  <div className="col-span-full">
                    <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 block">Email</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="email@gmail.com" />
                  </div>
                  
                  <div className={mode === 'signup' ? 'md:col-span-1' : 'col-span-full'}>
                    <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 block">Password</label>
                    <input required type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="••••••••" />
                  </div>

                  {mode === 'signup' && (
                    <div className="md:col-span-1">
                      <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2 block">Confirm Password</label>
                      <input required type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleInputChange} className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="••••••••" />
                    </div>
                  )}
                </div>

                <button 
                  disabled={loading}
                  type="submit" 
                  className="w-full bg-[#D4AF37] text-black py-5 rounded-2xl font-black tracking-[0.4em] text-xs shadow-xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-all disabled:opacity-50"
                >
                  {loading ? 'INITIATING...' : mode === 'login' ? 'ACCESS SANCTUARY' : 'CREATE ACCOUNT'}
                </button>
                
                <p className="text-center text-gray-600 text-xs mt-6">
                  {mode === 'login' ? "Don't have a sanctuary?" : "Already a member?"}
                  <button 
                    type="button"
                    onClick={() => {
                      setMode(mode === 'login' ? 'signup' : 'login');
                      setError(null);
                    }}
                    className="ml-2 gold-text font-black uppercase tracking-widest hover:underline"
                  >
                    {mode === 'login' ? 'Sign Up' : 'Log In'}
                  </button>
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;

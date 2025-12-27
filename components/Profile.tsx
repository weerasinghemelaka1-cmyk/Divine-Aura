
import React, { useState, useRef } from 'react';
import { User, Order, OrderStatus, SanctumSettings } from '../types';
// Added CheckCircle2 to imports
import { Compass, Calendar, MapPin, Phone, Package, Clock, Zap, ExternalLink, Sparkles, Edit3, Save, X, LogOut, Camera, Briefcase, Heart, Mail, CreditCard, Landmark, AlertCircle, Loader2, Copy, Check, Upload, Info, CheckCircle2 } from 'lucide-react';
import { AURA_TIERS } from '../constants';

interface ProfileProps {
  user: User;
  orders: Order[];
  formatPrice: (price: number) => string;
  onUpdateUser: (updatedUser: User) => void;
  onLogout: () => void;
  settings: SanctumSettings;
  onUpdateOrder?: (order: Order) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, orders, formatPrice, onUpdateUser, onLogout, settings, onUpdateOrder }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...user });
  const [profileImage, setProfileImage] = useState<string | null>(user.profileImageUrl || null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const userOrders = orders.filter(o => o.email === user.email);
  
  const calculateAge = (birthday: string) => {
    if (!birthday) return 0;
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const currentTier = [...AURA_TIERS].reverse().find(t => userOrders.length >= t.minOrders) || AURA_TIERS[0];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfileImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onUpdateUser({
      ...editData,
      profileImageUrl: profileImage || undefined
    });
    setIsEditing(false);
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSlipUpload = (orderId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onUpdateOrder) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const order = orders.find(o => o.id === orderId);
        if (order) {
          onUpdateOrder({
            ...order,
            paymentSlipUrl: reader.result as string,
            status: OrderStatus.AWAITING_PAYMENT 
          });
          alert("Payment slip uploaded to the Divine Registry for verification.");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusDisplay = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.COMPLETED: 
        return { label: 'MANIFESTED', color: 'bg-emerald-900/10 text-emerald-500 border-emerald-900/20' };
      case OrderStatus.PAID:
        return { label: 'EXCHANGE CONFIRMED', color: 'bg-cyan-900/10 text-cyan-400 border-cyan-900/20' };
      case OrderStatus.AWAITING_PAYMENT: 
        return { label: 'AWAITING EXCHANGE', color: 'bg-amber-900/10 text-amber-500 border-amber-900/20' };
      case OrderStatus.PROCESSING: 
        return { label: 'ORACLE INTERPRETING', color: 'bg-indigo-900/10 text-indigo-400 border-indigo-900/20' };
      case OrderStatus.CANCELLED: 
        return { label: 'VOIDED', color: 'bg-red-900/10 text-red-500 border-red-900/20' };
      default: 
        return { label: 'PENDING EXCHANGE', color: 'bg-yellow-900/10 text-yellow-500 border-yellow-900/20' };
    }
  };

  const downloadReading = (pdfUrl: string, orderName: string) => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `Reading-${orderName.replace(/\s+/g, '-')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-reveal-up">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-[#111115] border border-gray-900 rounded-[40px] p-10 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-6">
               <Sparkles className="gold-text opacity-10" size={60} />
            </div>
            
            <div className="relative w-40 h-40 rounded-full border-4 border-[#D4AF37]/20 mx-auto mb-8 p-1">
              <img 
                src={profileImage || 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&q=80&w=400'} 
                className="w-full h-full object-cover rounded-full" 
                alt={user.name}
              />
              {isEditing && (
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 bg-[#D4AF37] text-black p-2 rounded-full border border-black shadow-lg hover:scale-110 transition-transform"
                >
                  <Camera size={16} />
                  <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </button>
              )}
            </div>
            
            {isEditing ? (
              <input 
                name="name" 
                value={editData.name} 
                onChange={handleInputChange}
                className="w-full bg-black border border-gray-800 rounded-xl px-4 py-2 text-center text-xl font-serif text-[#D4AF37] mb-4"
                placeholder="Enter your Spiritual Name"
              />
            ) : (
              <h2 className="text-3xl font-serif mb-2">{user.name}</h2>
            )}

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-800 bg-black/40 mb-10">
               <div className="w-2 h-2 rounded-full" style={{ backgroundColor: currentTier.color }}></div>
               <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: currentTier.color }}>{currentTier.name} Tier</span>
            </div>

            <div className="space-y-6 text-left border-t border-gray-900 pt-8">
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <Mail size={18} className="gold-text shrink-0" />
                {isEditing ? (
                  <input name="email" value={editData.email} onChange={handleInputChange} className="bg-transparent border-b border-gray-800 w-full outline-none text-gray-300 focus:border-[#D4AF37]" placeholder="Account Email Address" />
                ) : (
                  <span className="truncate">{user.email}</span>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <Calendar size={18} className="gold-text shrink-0" />
                {isEditing ? (
                  <input type="date" name="birthday" value={editData.birthday} onChange={handleInputChange} className="bg-transparent border-b border-gray-800 w-full outline-none text-gray-300 focus:border-[#D4AF37]" />
                ) : (
                  <span>{user.birthday} ({calculateAge(user.birthday)} Seasons Old)</span>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <Briefcase size={18} className="gold-text shrink-0" />
                {isEditing ? (
                  <input name="job" value={editData.job} onChange={handleInputChange} className="bg-transparent border-b border-gray-800 w-full outline-none text-gray-300 focus:border-[#D4AF37]" placeholder="Life Calling / Occupation" />
                ) : (
                  <span>{user.job || 'Seeker'}</span>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <Heart size={18} className="gold-text shrink-0" />
                {isEditing ? (
                  <select name="maritalStatus" value={editData.maritalStatus} onChange={handleInputChange} className="bg-transparent border-b border-gray-800 w-full outline-none text-gray-300 focus:border-[#D4AF37]">
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="In a Relationship">In a Relationship</option>
                    <option value="Divorced">Divorced</option>
                  </select>
                ) : (
                  <span>{user.maritalStatus || 'Single'}</span>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <Phone size={18} className="gold-text shrink-0" />
                {isEditing ? (
                  <input name="whatsapp" value={editData.whatsapp} onChange={handleInputChange} className="bg-transparent border-b border-gray-800 w-full outline-none text-gray-300 focus:border-[#D4AF37]" placeholder="WhatsApp Number (+94...)" />
                ) : (
                  <span>{user.whatsapp || 'No WhatsApp'}</span>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <MapPin size={18} className="gold-text shrink-0" />
                {isEditing ? (
                  <textarea name="address" value={editData.address} onChange={handleInputChange} className="bg-transparent border-b border-gray-800 w-full outline-none text-gray-300 focus:border-[#D4AF37] h-12 resize-none" placeholder="Enter Residential Address" />
                ) : (
                  <span className="break-words">{user.country} - {user.address}</span>
                )}
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3">
              {isEditing ? (
                <div className="flex gap-2">
                  <button onClick={handleSave} className="flex-1 bg-[#D4AF37] text-black py-3 rounded-2xl font-black text-[10px] tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] transition-all">
                    <Save size={14} /> SAVE CHANGES
                  </button>
                  <button onClick={() => { setIsEditing(false); setEditData({...user}); setProfileImage(user.profileImageUrl || null); }} className="px-4 bg-gray-900 border border-gray-800 text-white rounded-2xl hover:bg-gray-800 transition-all">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <button onClick={() => setIsEditing(true)} className="w-full bg-gray-900 border border-gray-800 text-white py-3 rounded-2xl font-black text-[10px] tracking-widest flex items-center justify-center gap-2 hover:border-[#D4AF37] transition-all">
                  <Edit3 size={14} /> EDIT PROFILE
                </button>
              )}
              <button onClick={onLogout} className="w-full bg-red-900/10 border border-red-900/30 text-red-500 py-3 rounded-2xl font-black text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-red-500 hover:text-white transition-all">
                <LogOut size={14} /> LOGOUT
              </button>
            </div>
          </div>

          <div className="bg-[#1A102D] border border-[#D4AF37]/10 rounded-[40px] p-8 shadow-xl">
             <h3 className="text-xl font-serif mb-6 flex items-center gap-2">
                <Landmark className="gold-text" size={20} /> Sacred Exchange
             </h3>
             <div className="space-y-6">
                <div>
                   <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-3">Bank Transfer (LKR)</p>
                   <div className="bg-black/40 p-5 rounded-2xl border border-white/5 space-y-2 text-[11px] font-light">
                      <div className="flex justify-between"><span className="text-gray-600">Bank:</span> <span className="text-gray-300">{settings.bankName}</span></div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Account:</span> 
                        <div className="flex items-center gap-2">
                          <span className="text-gray-300 font-mono">{settings.accountNumber}</span>
                          <button onClick={() => handleCopy(settings.accountNumber, 'acc')} className="text-gray-500 hover:text-[#D4AF37] transition-colors">
                            {copiedField === 'acc' ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Name:</span> 
                        <div className="flex items-center gap-2">
                          <span className="text-gray-300">{settings.accountHolder}</span>
                          <button onClick={() => handleCopy(settings.accountHolder, 'name')} className="text-gray-500 hover:text-[#D4AF37] transition-colors">
                            {copiedField === 'name' ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                          </button>
                        </div>
                      </div>
                   </div>
                </div>
                <div>
                   <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mb-3">PayPal (USD)</p>
                   <div className="bg-black/40 p-5 rounded-2xl border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono text-gray-300">{settings.paypalEmail}</span>
                        <button onClick={() => handleCopy(settings.paypalEmail, 'paypal')} className="text-gray-500 hover:text-[#D4AF37] transition-colors">
                          {copiedField === 'paypal' ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                        </button>
                      </div>
                      <Mail size={14} className="text-[#D4AF37]" />
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Order History */}
        <div className="lg:col-span-2 space-y-10">
          <div className="flex items-center justify-between">
            <h3 className="text-4xl font-serif">Your Readings Archive</h3>
            <div className="h-px bg-gray-900 flex-1 ml-10"></div>
          </div>

          <div className="bg-indigo-900/10 border border-indigo-900/20 rounded-[32px] p-6 mb-10 flex gap-4 items-center">
            <Info size={20} className="text-indigo-400 shrink-0" />
            <p className="text-xs text-indigo-300 italic font-light">
              Default reading delivery is <span className="font-bold">7 days</span> from the date of exchange confirmation. Priority transit options are processed faster as per your selection.
            </p>
          </div>

          {userOrders.length === 0 ? (
            <div className="py-40 text-center bg-[#111115] border border-gray-900 rounded-[40px] shadow-inner">
               <Package size={60} className="text-gray-800 mx-auto mb-6" />
               <p className="text-gray-600 italic">No sacred records found in your vault yet.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {[...userOrders].reverse().map(order => {
                const status = getStatusDisplay(order.status);
                const canUploadSlip = order.status === OrderStatus.AWAITING_PAYMENT && !order.paymentSlipUrl;
                
                return (
                  <div key={order.id} className="bg-[#111115] border border-gray-900 rounded-[32px] p-8 flex flex-col md:flex-row items-center gap-10 hover:border-[#D4AF37]/20 transition-all group shadow-md">
                     <div className="flex-1 w-full">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <span className="text-[10px] text-gray-600 uppercase font-black tracking-widest block mb-1">#{order.id}</span>
                            <h4 className="text-2xl font-serif group-hover:text-[#D4AF37] transition-colors">{order.productName}</h4>
                          </div>
                          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${status.color}`}>
                            {status.label}
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap gap-4 mb-8">
                          {order.withAngelGuidance && <span className="text-[9px] gold-text font-black tracking-widest uppercase bg-[#1A102D] px-3 py-1 rounded-full border border-[#D4AF37]/10">+ Angel Guidance</span>}
                          <span className="text-[9px] text-gray-500 font-black tracking-widest uppercase bg-black px-3 py-1 rounded-full border border-gray-800 flex items-center gap-2">
                             <Clock size={10} /> {order.deliverySpeed === 'standard' ? 'Standard (7 Days)' : order.deliverySpeed}
                          </span>
                          <span className="text-[9px] gold-text font-black tracking-widest uppercase bg-black px-3 py-1 rounded-full border border-gray-800 flex items-center gap-2">
                             <CreditCard size={10} /> {formatPrice(order.price)}
                          </span>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-gray-900 pt-6 gap-4">
                           <div className="flex flex-col">
                              <span className="text-[10px] text-gray-700 uppercase font-black tracking-widest">Reading Ordered</span>
                              <span className="text-sm text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</span>
                           </div>
                           
                           {canUploadSlip && (
                             <div className="flex flex-col sm:flex-row items-center gap-3">
                               <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-3 flex gap-3 items-center">
                                  <AlertCircle size={14} className="text-amber-500" />
                                  <p className="text-[9px] text-amber-300 font-bold uppercase tracking-widest leading-none">
                                     Upload Exchange Slip
                                  </p>
                               </div>
                               <label className="bg-[#D4AF37] text-black px-6 py-2 rounded-full font-black text-[10px] tracking-widest hover:scale-105 transition-all cursor-pointer flex items-center gap-2">
                                  <Upload size={14} /> CHOOSE FILE (PDF/IMG)
                                  <input type="file" className="hidden" accept="image/*,application/pdf" onChange={(e) => handleSlipUpload(order.id, e)} />
                               </label>
                             </div>
                           )}

                           {order.paymentSlipUrl && order.status === OrderStatus.AWAITING_PAYMENT && (
                             <div className="flex items-center gap-2 text-amber-400 animate-pulse">
                               <Check size={14} />
                               <span className="text-[9px] font-bold uppercase tracking-widest">Slip Uploaded - Verifying</span>
                             </div>
                           )}

                           {order.status === OrderStatus.PAID && (
                             <div className="flex items-center gap-2 text-cyan-400">
                               <CheckCircle2 size={14} className="text-cyan-400" />
                               <span className="text-[9px] font-bold uppercase tracking-widest">Exchange Confirmed - Queue Priority</span>
                             </div>
                           )}

                           {order.status === OrderStatus.PROCESSING && (
                             <div className="flex items-center gap-3">
                                <Loader2 size={12} className="animate-spin text-indigo-400" />
                                <span className="text-[9px] text-indigo-300 font-bold uppercase tracking-widest">Oracle is Focusing...</span>
                             </div>
                           )}
                           
                           {order.pdfUrl && order.status === OrderStatus.COMPLETED && (
                             <button 
                               onClick={() => downloadReading(order.pdfUrl!, order.productName)}
                               className="flex items-center gap-2 bg-[#D4AF37] text-black px-6 py-2 rounded-full font-black text-[10px] tracking-widest hover:scale-105 transition-all"
                             >
                                <ExternalLink size={14} /> DOWNLOAD INTERPRETATION
                             </button>
                           )}
                        </div>
                     </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;


import React, { useState, useEffect } from 'react';
import { Product, Order, OrderStatus, DeliverySpeed, User, SanctumSettings } from '../types';
import { Camera, Shield, FileText, Upload, Sparkles, X, Clock } from 'lucide-react';

interface OrderFormProps {
  product: Product;
  withAngelGuidance: boolean;
  deliverySpeed: DeliverySpeed;
  currentUser: User | null;
  currency: 'LKR' | 'USD';
  settings: SanctumSettings;
  onSubmit: (order: Order) => void;
  formatPrice: (price: number) => string;
}

const OrderForm: React.FC<OrderFormProps> = ({ product, withAngelGuidance, deliverySpeed, currentUser, currency, settings, onSubmit, formatPrice }) => {
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    address: currentUser?.address || '',
    country: currentUser?.country || '',
    birthday: currentUser?.birthday || '',
    job: '',
    maritalStatus: 'single',
    whatsapp: currentUser?.whatsapp || '',
  });

  const [selfie, setSelfie] = useState<string | null>(currentUser?.profileImageUrl || null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelfie(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getDeliveryPrice = (speed: DeliverySpeed) => {
    switch (speed) {
      case '1day': return settings.price1Day;
      case '6hour': return settings.price6Hour;
      case '2hour': return settings.price2Hour;
      default: return 0;
    }
  };

  const totalPrice = product.price + 
    (withAngelGuidance ? settings.priceAngelGuidance : 0) + 
    getDeliveryPrice(deliverySpeed);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      userId: currentUser?.id,
      productId: product.id,
      productName: product.name,
      price: totalPrice,
      currency: currency,
      withAngelGuidance: withAngelGuidance,
      deliverySpeed: deliverySpeed,
      customerName: formData.name,
      email: formData.email,
      address: formData.address,
      country: formData.country,
      birthday: formData.birthday,
      job: formData.job,
      maritalStatus: formData.maritalStatus,
      whatsapp: formData.whatsapp,
      selfieUrl: selfie || '',
      status: OrderStatus.AWAITING_PAYMENT,
      createdAt: new Date().toISOString(),
      messages: []
    };
    onSubmit(newOrder);
  };

  return (
    <section className="py-20 max-w-4xl mx-auto px-4 reveal-up">
      <div className="bg-[#111115] border border-gray-900 rounded-[32px] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-gray-900 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-serif mb-1">Book Your Reading</h2>
            <p className="text-gray-500 text-sm">
              Archiving: <span className="text-[#D4AF37] font-bold">{product.name}</span>
              {withAngelGuidance && <span className="text-[#D4AF37] ml-2">+ Angel Guidance</span>}
              <span className="text-gray-600 ml-2">({deliverySpeed === 'standard' ? 'Standard' : 'Priority'} Transit)</span>
            </p>
          </div>
          <Sparkles className="text-[#D4AF37]" />
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-[#D4AF37] text-xs uppercase tracking-widest font-black flex items-center gap-2">
                <FileText size={14} /> Personal Registry
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-black">Full Name</label>
                  <input required name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-[#0B0B0E] border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-black">Email Address</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-[#0B0B0E] border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="email@example.com" />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-black">Date of Birth</label>
                  <input required type="date" name="birthday" value={formData.birthday} onChange={handleInputChange} className="w-full bg-[#0B0B0E] border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-black">Life Calling (Job)</label>
                  <input required name="job" value={formData.job} onChange={handleInputChange} className="w-full bg-[#0B0B0E] border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="Your profession" />
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-[#D4AF37] text-xs uppercase tracking-widest font-black flex items-center gap-2">
                <Shield size={14} /> Anchor Points
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-black">Current Residence</label>
                  <input required name="address" value={formData.address} onChange={handleInputChange} className="w-full bg-[#0B0B0E] border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="Full address" />
                </div>
                <div>
                  <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-black">Nation</label>
                  <input required name="country" value={formData.country} onChange={handleInputChange} className="w-full bg-[#0B0B0E] border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="Sri Lanka" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-black">Status</label>
                    <select name="maritalStatus" value={formData.maritalStatus} onChange={handleInputChange} className="w-full bg-[#0B0B0E] border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none text-sm appearance-none">
                      <option value="single">Single</option>
                      <option value="married">Married</option>
                      <option value="coupled">Coupled</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-black">WhatsApp</label>
                    <input required name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} className="w-full bg-[#0B0B0E] border border-gray-800 rounded-2xl px-5 py-4 focus:border-[#D4AF37] outline-none transition-all text-sm" placeholder="Phone number" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-[#0B0B0E] border-2 border-dashed border-gray-800 rounded-3xl p-10 text-center">
            {selfie ? (
              <div className="relative inline-block group">
                <img src={selfie} alt="Selfie" className="w-48 h-48 object-cover rounded-2xl border border-[#D4AF37] shadow-lg" />
                <button type="button" onClick={() => setSelfie(null)} className="absolute -top-3 -right-3 bg-red-500 p-2 rounded-full text-white shadow-xl opacity-0 group-hover:opacity-100 transition-opacity"><X size={16} /></button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-800">
                   <Camera className="text-gray-500" size={24} />
                </div>
                <h4 className="text-xl font-serif">Aura Capture (Optional)</h4>
                <p className="text-gray-500 text-sm max-w-sm mx-auto mb-6">A visual anchor helps the Oracle connect with your energy resonance during the reading.</p>
                <label className="inline-flex items-center gap-3 bg-transparent border border-[#D4AF37]/40 text-[#D4AF37] px-8 py-3 rounded-full font-black text-xs cursor-pointer hover:bg-[#D4AF37] hover:text-black transition-all uppercase tracking-widest">
                  <Upload size={16} /> SELECT IMAGE FILE
                  <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
                </label>
              </div>
            )}
          </div>

          <div className="bg-[#1A102D] p-10 rounded-[40px] border border-[#D4AF37]/20 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <Sparkles size={100} className="gold-text" />
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
              <div>
                <span className="text-gray-400 uppercase tracking-widest text-[10px] font-black block mb-1">Final Reading Exchange</span>
                <span className="text-5xl font-serif text-[#D4AF37]">{formatPrice(totalPrice)}</span>
              </div>
              <button type="submit" className="w-full md:w-auto bg-[#D4AF37] text-black px-12 py-6 rounded-2xl font-black text-xs tracking-[0.4em] shadow-2xl hover:bg-white transition-all uppercase">PLACE READING</button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default OrderForm;

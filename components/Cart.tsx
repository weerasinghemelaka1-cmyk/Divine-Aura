
import React, { useState } from 'react';
import { ShoppingBag, Trash2, Tag, ArrowRight, Sparkles, Clock } from 'lucide-react';
import { CartItem, DeliverySpeed, SanctumSettings } from '../types';
import { PROMO_CODES } from '../constants';

interface CartProps {
  items: CartItem[];
  settings: SanctumSettings;
  onRemove: (id: string) => void;
  onCheckout: () => void;
  formatPrice: (price: number) => string;
}

const Cart: React.FC<CartProps> = ({ items, settings, onRemove, onCheckout, formatPrice }) => {
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const getDeliveryPrice = (speed: DeliverySpeed) => {
    switch (speed) {
      case '1day': return settings.price1Day;
      case '6hour': return settings.price6Hour;
      case '2hour': return settings.price2Hour;
      default: return 0;
    }
  };

  const subtotal = items.reduce((sum, item) => {
    const basePrice = item.product.price;
    const addonPrice = item.withAngelGuidance ? settings.priceAngelGuidance : 0;
    const deliveryPrice = getDeliveryPrice(item.deliverySpeed);
    return sum + ((basePrice + addonPrice + deliveryPrice) * item.quantity);
  }, 0);

  const total = subtotal * (1 - discount);

  const applyPromo = () => {
    const code = promoCode.toUpperCase();
    if (PROMO_CODES[code]) {
      setDiscount(PROMO_CODES[code]);
      alert('Divine Code Accepted: Your exchange has been adjusted.');
    } else {
      alert('Sacred code not found in the archives.');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4 reveal-up">
        <div className="p-8 bg-gray-900/40 rounded-full mb-10 border border-gray-800">
           <ShoppingBag size={80} className="text-gray-800" />
        </div>
        <h2 className="text-4xl font-serif mb-4">The Vault is Empty</h2>
        <p className="text-gray-500 italic max-w-xs text-center leading-relaxed">The spirits await your selection to begin the manifestation process.</p>
      </div>
    );
  }

  return (
    <section className="py-20 max-w-6xl mx-auto px-6 reveal-up">
      <div className="flex items-center gap-6 mb-16">
        <h2 className="text-5xl font-serif">Selected Archives</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-[#D4AF37]/30 to-transparent"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-8">
          {items.map((item) => (
            <div key={item.id} className="bg-[#111115] border border-gray-900 rounded-[32px] p-8 flex flex-col sm:flex-row items-center gap-10 hover:border-[#D4AF37]/20 transition-all duration-500 group">
              <div className="w-40 h-40 shrink-0 overflow-hidden rounded-2xl border border-gray-800">
                 <img src={item.product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              </div>
              <div className="flex-1 w-full">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-2xl font-serif">{item.product.name}</h4>
                  <button onClick={() => onRemove(item.id)} className="text-gray-700 hover:text-red-500 transition-colors p-2">
                    <Trash2 size={20} />
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-4 mb-6">
                  {item.withAngelGuidance && (
                    <div className="flex items-center gap-2 text-[9px] text-[#D4AF37] font-black uppercase tracking-widest bg-[#1A102D] px-3 py-1 rounded-full border border-[#D4AF37]/20">
                      <Sparkles size={10} /> + Angel Guidance
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-[9px] text-gray-400 font-black uppercase tracking-widest bg-gray-900 px-3 py-1 rounded-full border border-gray-800">
                    <Clock size={10} className="gold-text" /> {item.deliverySpeed === 'standard' ? 'Standard' : item.deliverySpeed === '1day' ? '1 Day' : item.deliverySpeed === '6hour' ? '6 Hours' : '2 Hours'} Delivery
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl gold-text font-serif">
                    {formatPrice(item.product.price + (item.withAngelGuidance ? settings.priceAngelGuidance : 0) + getDeliveryPrice(item.deliverySpeed))}
                  </span>
                  <div className="px-4 py-2 bg-gray-900 rounded-xl border border-gray-800">
                    <span className="text-gray-500 text-[10px] uppercase font-black tracking-widest">Qty: {item.quantity}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="bg-[#1A102D] rounded-[40px] p-10 border border-[#D4AF37]/20 shadow-2xl sticky top-32">
            <h3 className="text-2xl font-serif mb-10 flex items-center gap-3">
              <Tag size={24} className="gold-text" /> Reading Exchange
            </h3>
            
            <div className="space-y-5 mb-10 text-sm font-light">
              <div className="flex justify-between text-gray-400">
                <span className="uppercase tracking-widest text-[10px] font-black">Archive Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-500 font-bold">
                  <span className="uppercase tracking-widest text-[10px]">Celestial Discount</span>
                  <span>-{formatPrice(subtotal * discount)}</span>
                </div>
              )}
              <div className="pt-6 border-t border-[#D4AF37]/20 flex justify-between items-end">
                <span className="text-lg font-serif italic">Total Exchange</span>
                <span className="text-4xl font-serif gold-text">{formatPrice(total)}</span>
              </div>
            </div>

            <div className="mb-10">
              <label className="block text-[10px] uppercase tracking-[0.3em] font-black text-gray-600 mb-3">Sacred Code Entry</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="MYSTIC20"
                  className="bg-[#0B0B0E] border border-gray-800 rounded-2xl px-6 py-4 text-xs w-full focus:outline-none focus:border-[#D4AF37] transition-all"
                />
                <button 
                  onClick={applyPromo}
                  className="bg-[#111115] text-[#D4AF37] border border-[#D4AF37]/30 px-6 py-4 rounded-2xl text-[10px] font-black tracking-widest hover:bg-[#D4AF37] hover:text-[#060608] transition-all"
                >
                  APPLY
                </button>
              </div>
            </div>

            <button 
              onClick={onCheckout}
              className="w-full bg-[#D4AF37] text-[#060608] py-6 rounded-2xl font-black tracking-[0.4em] text-xs shadow-xl flex items-center justify-center gap-4 hover:scale-105 transition-all"
            >
              INITIALIZE TRANSIT <ArrowRight size={18} />
            </button>
            
            <p className="mt-8 text-center text-gray-600 text-[9px] uppercase tracking-widest font-black leading-relaxed">
              *By proceeding, you agree to the cosmic laws of manifestation and delivery timelines.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;

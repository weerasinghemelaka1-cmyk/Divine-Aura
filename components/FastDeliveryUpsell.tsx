
import React from 'react';
import { Clock, Zap, ArrowRight, X, Sparkles, TrendingUp } from 'lucide-react';
import { Order, DeliverySpeed, SanctumSettings } from '../types';

interface FastDeliveryUpsellProps {
  order: Order;
  settings: SanctumSettings;
  onUpgrade: (orderId: string, newSpeed: DeliverySpeed, additionalCost: number) => void;
  onClose: () => void;
  formatPrice: (price: number) => string;
}

const FastDeliveryUpsell: React.FC<FastDeliveryUpsellProps> = ({ 
  order, 
  settings, 
  onUpgrade, 
  onClose, 
  formatPrice 
}) => {
  if (order.deliverySpeed === '2hour') return null; // Already at max speed

  const speeds: { speed: DeliverySpeed; label: string; time: string; price: number }[] = [
    { speed: '1day', label: '1 Day Priority', time: '24 Hours', price: settings.price1Day },
    { speed: '6hour', label: '6 Hour Express', time: '6 Hours', price: settings.price6Hour },
    { speed: '2hour', label: '2 Hour Divine', time: '2 Hours', price: settings.price2Hour },
  ];

  // Only show speeds faster than current
  const availableUpgrades = speeds.filter(s => {
    if (order.deliverySpeed === 'standard') return true;
    if (order.deliverySpeed === '1day') return s.speed === '6hour' || s.speed === '2hour';
    if (order.deliverySpeed === '6hour') return s.speed === '2hour';
    return false;
  });

  if (availableUpgrades.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-[#0B0B0E] border border-[#D4AF37]/30 rounded-[48px] overflow-hidden shadow-[0_0_150px_rgba(212,175,55,0.1)] animate-reveal-up">
        <div className="relative p-10 md:p-16 text-center">
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 text-gray-600 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-[#D4AF37]/20 blur-2xl rounded-full animate-pulse"></div>
              <div className="relative bg-black border border-[#D4AF37]/40 w-20 h-20 rounded-3xl flex items-center justify-center">
                <Clock className="text-[#D4AF37]" size={36} />
              </div>
            </div>
          </div>

          <h3 className="text-3xl md:text-4xl font-serif text-white mb-4">Accelerate Manifestation?</h3>
          <p className="text-gray-400 font-light italic mb-10 leading-relaxed">
            Your current alignment is set to <span className="text-white font-bold">{order.deliverySpeed === 'standard' ? 'Standard (7 Days)' : order.deliverySpeed}</span>. 
            The Oracle can prioritize your energy signature for a swifter interpretation.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {availableUpgrades.map((u) => (
              <button
                key={u.speed}
                onClick={() => onUpgrade(order.id, u.speed, u.price)}
                className="group bg-white/5 border border-white/10 p-6 rounded-[32px] hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all text-left relative overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Zap size={80} className="text-[#D4AF37]" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">{u.time}</p>
                <h4 className="text-sm font-serif text-white mb-3">{u.label}</h4>
                <p className="text-[#D4AF37] font-black text-xs">+{formatPrice(u.price)}</p>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <button 
              onClick={onClose}
              className="w-full text-gray-500 hover:text-white py-4 rounded-2xl font-black uppercase tracking-[0.4em] text-[10px] transition-all"
            >
              KEEP CURRENT ALIGNMENT
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-center gap-3">
            <Sparkles size={14} className="text-[#D4AF37]" />
            <span className="text-[9px] text-gray-600 uppercase font-black tracking-[0.3em]">Priority Transit reduces interpretation queue wait-time</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FastDeliveryUpsell;

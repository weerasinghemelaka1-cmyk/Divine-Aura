
import React, { useState } from 'react';
import { X, ShoppingCart, Sparkles, ArrowRight, ToggleLeft as Toggle, ToggleRight, Zap, Clock, MessageCircle, TrendingDown } from 'lucide-react';
import { Product, DeliverySpeed, SanctumSettings } from '../types';
import { DEFAULT_RATES } from '../constants';

interface ProductDetailsModalProps {
  product: Product;
  settings: SanctumSettings;
  onClose: () => void;
  onAddToCart: (product: Product, withAngelGuidance: boolean, deliverySpeed: DeliverySpeed) => void;
  onBookNow: (product: Product, withAngelGuidance: boolean, deliverySpeed: DeliverySpeed) => void;
  formatPrice: (price: number) => string;
}

const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ 
  product, 
  settings,
  onClose, 
  onAddToCart, 
  onBookNow,
  formatPrice 
}) => {
  const [withAngelGuidance, setWithAngelGuidance] = useState(false);
  const [deliverySpeed, setDeliverySpeed] = useState<DeliverySpeed>('standard');

  const getDeliveryPrice = (speed: DeliverySpeed) => {
    switch (speed) {
      case '1day': return settings.price1Day;
      case '6hour': return settings.price6Hour;
      case '2hour': return settings.price2Hour;
      default: return 0;
    }
  };

  const getDefaultDeliveryPrice = (speed: DeliverySpeed) => {
    switch (speed) {
      case '1day': return DEFAULT_RATES.speed1Day;
      case '6hour': return DEFAULT_RATES.speed6Hour;
      case '2hour': return DEFAULT_RATES.speed2Hour;
      default: return 0;
    }
  };

  const currentDeliveryPrice = getDeliveryPrice(deliverySpeed);
  const angelPrice = settings.priceAngelGuidance;
  const totalPrice = product.price + (withAngelGuidance ? angelPrice : 0) + currentDeliveryPrice;

  const isUrgent = deliverySpeed === '6hour' || deliverySpeed === '2hour';

  // Discount calculation for Angel Guidance
  const angelDiscount = DEFAULT_RATES.angelGuidance > settings.priceAngelGuidance;

  return (
    <div className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="divine-glass w-full max-w-4xl max-h-[90vh] rounded-[40px] overflow-hidden relative shadow-2xl flex flex-col lg:flex-row animate-reveal-up border-white/5">
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 z-20 bg-black/50 text-white p-2.5 rounded-full hover:bg-[#D4AF37] hover:text-black transition-all border border-white/10"
        >
          <X size={18} />
        </button>

        <div className="lg:w-2/5 relative h-[250px] lg:h-auto overflow-hidden">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-all duration-[3s]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030305] lg:bg-gradient-to-r via-transparent to-transparent"></div>
          
          <div className="absolute bottom-6 left-6">
             <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                <Sparkles className="gold-text" size={14} />
                <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">Reading Archive</p>
             </div>
          </div>
        </div>

        <div className="lg:w-3/5 p-8 md:p-10 flex flex-col overflow-y-auto custom-scrollbar">
          <div className="mb-4">
            <span className="text-[8px] uppercase font-black tracking-[0.3em] text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
              {product.category || 'General'}
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif mb-4 leading-tight">{product.name}</h2>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="text-white text-3xl font-serif">{formatPrice(totalPrice)}</span>
            {isUrgent && (
              <span className="bg-red-500/10 text-red-400 text-[8px] px-2.5 py-1 rounded-full border border-red-500/20 font-black uppercase tracking-widest flex items-center gap-1 animate-pulse">
                 <Zap size={10} /> URGENT
              </span>
            )}
          </div>

          <p className="text-gray-400 text-sm font-light leading-relaxed mb-8 italic font-serif">
            {product.description}
          </p>

          <div className="space-y-4 mb-8">
             <button 
               onClick={() => setWithAngelGuidance(!withAngelGuidance)}
               className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all ${withAngelGuidance ? 'bg-purple-500/10 border-purple-500/40' : 'bg-white/5 border-white/5 hover:border-white/20'}`}
             >
                <div className="text-left">
                   <h4 className="text-[9px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                     <Sparkles size={12} className="gold-text" /> Angel Guidance Addon
                   </h4>
                   <div className="flex items-center gap-2">
                      <p className="text-[8px] text-gray-500">Higher-plane messaging</p>
                      <p className="text-[8px] font-black gold-text">
                        {angelDiscount && <span className="line-through opacity-50 mr-1">{formatPrice(DEFAULT_RATES.angelGuidance)}</span>}
                        +{formatPrice(settings.priceAngelGuidance)}
                      </p>
                      {angelDiscount && <TrendingDown size={10} className="text-green-500" />}
                   </div>
                </div>
                {withAngelGuidance ? <ToggleRight className="text-purple-400" size={20} /> : <Toggle className="text-gray-700" size={20} />}
             </button>

             <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                <h4 className="text-[9px] font-black text-white uppercase tracking-widest mb-3 flex items-center gap-2">
                   <Clock size={12} className="text-cyan-400" /> Delivery Protocol
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                  {(['standard', '1day', '6hour', '2hour'] as DeliverySpeed[]).map((speed) => {
                    const price = getDeliveryPrice(speed);
                    const defaultPrice = getDefaultDeliveryPrice(speed);
                    const isDiscounted = price < defaultPrice && speed !== 'standard';

                    return (
                      <button
                        key={speed}
                        onClick={() => setDeliverySpeed(speed)}
                        className={`relative group text-[8px] font-black uppercase py-2.5 px-2 rounded-xl border transition-all ${
                          deliverySpeed === speed 
                          ? 'bg-[#D4AF37] text-black border-[#D4AF37]' 
                          : 'bg-black/40 text-gray-500 border-white/5 hover:border-white/20'
                        }`}
                      >
                        <span className="block">{speed === 'standard' ? 'Standard (7d)' : speed === '1day' ? '1 Day' : speed === '6hour' ? '6 Hrs' : '2 Hrs'}</span>
                        {isDiscounted && <TrendingDown size={10} className="absolute -top-1 -right-1 text-green-500 bg-black rounded-full" />}
                      </button>
                    );
                  })}
                </div>

                {/* Urgent Delivery Note */}
                {isUrgent ? (
                  <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 flex gap-3 items-start animate-reveal-up">
                    <MessageCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
                    <p className="text-[9px] text-red-300 leading-relaxed font-bold uppercase tracking-widest">
                      Before selecting {deliverySpeed === '6hour' ? '6 Hours' : '2 Hours'} transit, 
                      please contact the Oracle on WhatsApp (+94 76 262 2448) 
                      to ensure availability for immediate reading focus.
                    </p>
                  </div>
                ) : (
                  <p className="text-[9px] text-gray-600 font-light italic leading-relaxed">
                    Standard delivery readings take approximately 7 days for deep meditative interpretation.
                  </p>
                )}
             </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-auto">
            <button 
              onClick={() => onBookNow(product, withAngelGuidance, deliverySpeed)}
              className="flex-1 bg-[#D4AF37] text-black py-4 rounded-xl font-black tracking-[0.3em] text-[9px] shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              INITIALIZE READING <ArrowRight size={14} />
            </button>
            <button 
              onClick={() => onAddToCart(product, withAngelGuidance, deliverySpeed)}
              className="px-6 py-4 border border-white/10 rounded-xl font-black tracking-[0.2em] text-[8px] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all bg-white/5 text-gray-400"
            >
              ADD TO VAULT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;

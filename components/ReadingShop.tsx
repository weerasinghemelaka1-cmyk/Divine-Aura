
import React, { useState, useMemo } from 'react';
import { ShoppingCart, Sparkles, Star, Eye, Zap } from 'lucide-react';
import { Product } from '../types';

interface ReadingShopProps {
  products: Product[];
  onBook: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  formatPrice: (price: number) => string;
  onViewDetails: (product: Product) => void;
}

const ReadingShop: React.FC<ReadingShopProps> = ({ products, onBook, onAddToCart, formatPrice, onViewDetails }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const baseCategories = ['All', 'Love', 'Marriage', 'Career', 'Business', 'General'];
    const existingCats = Array.from(new Set(products.map(p => p.category).filter(Boolean))) as string[];
    return Array.from(new Set([...baseCategories, ...existingCats]));
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter(p => p.category === activeCategory);
  }, [products, activeCategory]);

  return (
    <section className="py-20 max-w-7xl mx-auto px-6">
      <div className="mb-20 text-center reveal-up">
        <div className="flex justify-center mb-6">
           <div className="p-3 rounded-full border border-purple-500/20 bg-purple-500/5">
              <Sparkles className="text-purple-400" size={24} />
           </div>
        </div>
        <h2 className="text-4xl md:text-6xl font-serif mb-4 tracking-tight">Accurate <span className="italic">Tarot Readings</span></h2>
        <p className="text-gray-400 max-w-xl mx-auto font-light text-lg italic">
          Bespoke Tarot interpretations and professional celestial guidance tailored for your journey.
        </p>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-2.5 rounded-full text-[9px] font-black tracking-[0.2em] uppercase transition-all border ${
                activeCategory === cat 
                ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-lg' 
                : 'divine-glass text-gray-500 border-white/5 hover:border-[#D4AF37]/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.map((product, idx) => (
          <div 
            key={product.id}
            className={`group relative divine-glass rounded-[32px] overflow-hidden hover:scale-[1.02] transition-all duration-500 reveal-up flex flex-col divine-glass-hover floating-card`}
            style={{ animationDelay: `${idx * 100}ms` }}
            onClick={() => onViewDetails(product)}
          >
            <div className="aspect-[4/5] overflow-hidden relative">
              <img 
                src={product.image} 
                alt={`${product.name} - Professional Tarot Reading at Divine Aura Sanctuary`}
                className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-transparent"></div>
              
              <div className="absolute top-5 left-5">
                 <div className="bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 text-[8px] font-black uppercase tracking-[0.2em] rounded-full text-purple-300">
                  {product.category || 'General'}
                </div>
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col relative z-10">
              <h3 className="text-2xl font-serif mb-4 leading-snug group-hover:gold-text transition-colors">{product.name}</h3>
              
              <div className="mt-auto">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-white text-2xl font-serif">{formatPrice(product.price)}</span>
                  <div className="flex gap-1">
                     <Star size={8} className="gold-text fill-gold-text" />
                     <Star size={8} className="gold-text fill-gold-text" />
                     <Star size={8} className="gold-text fill-gold-text" />
                  </div>
                </div>
                
                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  <button 
                    onClick={() => onBook(product)}
                    className="flex-1 bg-white/5 border border-white/10 text-white py-4 rounded-2xl font-black text-[9px] tracking-[0.2em] hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] transition-all"
                  >
                    BOOK NOW
                  </button>
                  <button 
                    onClick={() => onAddToCart(product)}
                    className="w-12 h-12 flex items-center justify-center bg-black/40 border border-white/5 rounded-2xl text-gray-500 hover:text-[#D4AF37] transition-all"
                  >
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReadingShop;

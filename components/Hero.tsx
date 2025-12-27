
import React from 'react';
import { ArrowRight, Sparkles, Compass } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
      {/* Energy Portal Visual */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-30">
        <div className="absolute inset-0 rounded-full border border-purple-500/20 animate-[spin_60s_linear_infinite]"></div>
        <div className="absolute inset-[80px] rounded-full border border-cyan-500/10 animate-[spin_40s_linear_infinite_reverse]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] bg-purple-600/10 rounded-full blur-[80px] animate-pulse"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto reveal-up">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full mb-8">
          <Sparkles size={12} className="text-purple-400" />
          <span className="text-gray-300 text-[10px] uppercase tracking-[0.3em] font-black">Reading Vault Open</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight tracking-tight">
          Accurate <br />
          <span className="italic shimmer-text font-light">Tarot Readings</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-xl mx-auto font-light leading-relaxed italic">
          Bespoke celestial insights delivered from the ether. Where ancient wisdom meets professional clarity.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={onExplore}
            className="group relative bg-[#D4AF37] text-black px-10 py-5 rounded-full font-black text-[10px] tracking-[0.3em] overflow-hidden hover:scale-105 transition-all shadow-[0_10px_30px_rgba(212,175,55,0.15)]"
          >
            <span className="relative z-10 flex items-center gap-2">START YOUR READING <ArrowRight size={16} /></span>
          </button>
          
          <button 
            onClick={onExplore} 
            className="group flex items-center gap-2 px-10 py-5 border border-white/10 rounded-full font-black text-[10px] tracking-[0.3em] hover:border-[#D4AF37]/50 transition-all text-gray-400 hover:text-white divine-glass"
          >
            <Compass size={16} className="group-hover:rotate-180 transition-transform duration-1000" />
            VIEW OFFERINGS
          </button>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-6 border-t border-white/5 pt-10 max-w-xl mx-auto">
           <div>
              <p className="text-xl font-serif gold-text mb-1">11:11</p>
              <p className="text-[9px] text-gray-500 uppercase tracking-widest font-black">Divine Sync</p>
           </div>
           <div>
              <p className="text-xl font-serif gold-text mb-1">99.9%</p>
              <p className="text-[9px] text-gray-500 uppercase tracking-widest font-black">Accuracy Rate</p>
           </div>
           <div>
              <p className="text-xl font-serif gold-text mb-1">∞ Soul</p>
              <p className="text-[9px] text-gray-500 uppercase tracking-widest font-black">Guidance</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


import React from 'react';
import { TrendingDown } from 'lucide-react';
import { SanctumSettings } from '../../../types';

interface PricingSettingsProps {
  settings: SanctumSettings;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const PricingSettings: React.FC<PricingSettingsProps> = ({ settings, onChange }) => {
  const fields = [
    { name: 'price1Day', label: '1 Day Transit' },
    { name: 'price6Hour', label: '6 Hour Transit' },
    { name: 'price2Hour', label: '2 Hour Transit' },
    { name: 'priceAngelGuidance', label: 'Angel Addon' }
  ];

  return (
    <section className="bg-[#0B0B0E] border border-gray-900 p-6 rounded-[28px] shadow-lg">
      <h4 className="text-sm font-serif text-white mb-6 flex items-center gap-3"><TrendingDown size={16} className="text-[#D4AF37]" /> Pricing Protocol (LKR)</h4>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {fields.map(field => (
          <div key={field.name}>
            <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block tracking-widest">{field.label}</label>
            <input 
              type="number" 
              name={field.name} 
              value={(settings as any)[field.name]} 
              onChange={onChange} 
              className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-[#D4AF37] font-bold" 
            />
          </div>
        ))}
      </div>
    </section>
  );
};

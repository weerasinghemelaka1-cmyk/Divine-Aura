
import React from 'react';
import { Search } from 'lucide-react';
import { SanctumSettings } from '../../../types';

interface SeoSettingsProps {
  settings: SanctumSettings;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const SeoSettings: React.FC<SeoSettingsProps> = ({ settings, onChange }) => {
  return (
    <section className="bg-[#0B0B0E] border border-gray-900 p-6 rounded-[28px] space-y-4 shadow-lg">
      <h4 className="text-sm font-serif text-white flex items-center gap-3"><Search size={16} className="text-[#D4AF37]" /> Global Oracle (SEO)</h4>
      <div className="space-y-4">
        <div>
          <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block tracking-widest">Meta Title</label>
          <input name="seoTitle" value={settings.seoTitle} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-400 focus:border-[#D4AF37] outline-none" />
        </div>
        <div>
          <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block tracking-widest">Sanctuary Description (Meta)</label>
          <textarea name="seoDescription" value={settings.seoDescription} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-400 focus:border-[#D4AF37] outline-none h-12 resize-none" />
        </div>
        <div>
          <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block tracking-widest">Global Keywords</label>
          <input name="seoKeywords" value={settings.seoKeywords} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-400 focus:border-[#D4AF37] outline-none" />
        </div>
      </div>
    </section>
  );
};

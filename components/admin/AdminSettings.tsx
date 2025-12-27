
import React, { useState } from 'react';
import { Settings, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { SanctumSettings } from '../../types';
import { IdentitySettings } from './settings/IdentitySettings';
import { SeoSettings } from './settings/SeoSettings';
import { PricingSettings } from './settings/PricingSettings';
import { FinancialSettings } from './settings/FinancialSettings';
import { IntegrationSettings } from './settings/IntegrationSettings';
import { SmtpSettings } from './settings/SmtpSettings';

interface AdminSettingsProps {
  settings: SanctumSettings;
  setSettings: React.Dispatch<React.SetStateAction<SanctumSettings>>;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({ settings, setSettings }) => {
  const [showSecrets, setShowSecrets] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    let val: any = value;
    if (type === 'checkbox') {
      val = (e.target as HTMLInputElement).checked;
    } else if (type === 'number') {
      val = value === '' ? 0 : parseFloat(value);
    }
    setSettings(prev => ({ ...prev, [name]: val }));
  };

  const handleSync = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }, 800);
  };

  return (
    <div className="p-8 max-w-6xl overflow-y-auto max-h-[90vh] custom-scrollbar animate-reveal-up mx-auto pb-32">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4 text-white">
          <div className="p-2.5 bg-[#D4AF37]/10 rounded-xl border border-[#D4AF37]/20"><Settings className="text-[#D4AF37]" size={24} /></div>
          <h3 className="text-2xl font-serif">Sanctum Configuration</h3>
        </div>
        <button onClick={() => setShowSecrets(!showSecrets)} className="text-gray-600 hover:text-white text-[9px] font-black uppercase tracking-[0.3em] flex items-center gap-2 transition-all">
          {showSecrets ? <EyeOff size={14} /> : <Eye size={14} />} {showSecrets ? 'MASK ARCHIVES' : 'REVEAL SECRETS'}
        </button>
      </div>

      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <IdentitySettings settings={settings} onChange={handleSettingsChange} setSettings={setSettings} />
          <SeoSettings settings={settings} onChange={handleSettingsChange} />
        </div>

        <PricingSettings settings={settings} onChange={handleSettingsChange} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FinancialSettings settings={settings} onChange={handleSettingsChange} />
          <IntegrationSettings settings={settings} onChange={handleSettingsChange} showSecrets={showSecrets} />
        </div>

        <SmtpSettings settings={settings} onChange={handleSettingsChange} />
      </div>

      {/* Very Compact Sync Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-sm px-4 z-[60]">
        <div className="bg-[#1A102D]/95 border border-[#D4AF37]/30 py-2 px-4 rounded-xl flex items-center justify-between shadow-2xl backdrop-blur-2xl">
          <div className="flex items-center gap-3">
            <ShieldCheck className={isSaved ? "text-emerald-400" : "text-[#D4AF37]"} size={14} />
            <span className="text-[8px] font-black uppercase tracking-widest text-white">{isSaved ? "HARMONIZED" : "ALIGN PENDING"}</span>
          </div>
          <button 
            disabled={isSaving} 
            className={`px-4 py-2 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all ${isSaved ? 'bg-emerald-500 text-black' : 'bg-[#D4AF37] text-black hover:scale-105 active:scale-95'} disabled:opacity-50`} 
            onClick={handleSync}
          >
            {isSaving ? 'SYNCING...' : isSaved ? 'SUCCESS' : 'SYNC CONFIG'}
          </button>
        </div>
      </div>
    </div>
  );
};

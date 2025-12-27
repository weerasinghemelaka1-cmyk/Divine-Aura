
import React from 'react';
import { Globe } from 'lucide-react';
import { SanctumSettings } from '../../../types';

interface IntegrationSettingsProps {
  settings: SanctumSettings;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  showSecrets: boolean;
}

export const IntegrationSettings: React.FC<IntegrationSettingsProps> = ({ settings, onChange, showSecrets }) => {
  return (
    <section className="bg-[#0B0B0E] border border-gray-900 p-6 rounded-[28px] shadow-lg space-y-4">
      <div className="flex items-center justify-between">
         <h4 className="text-sm font-serif text-white flex items-center gap-3"><Globe size={16} className="text-[#D4AF37]" /> Google Link</h4>
         <input type="checkbox" name="enableGoogleLogin" checked={settings.enableGoogleLogin} onChange={onChange} className="w-4 h-4 accent-[#D4AF37]" />
      </div>
      <div>
        <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block">Client ID</label>
        <input type={showSecrets ? "text" : "password"} name="googleClientId" value={settings.googleClientId} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-600 font-mono" />
      </div>
      <div>
        <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block">Client Secret</label>
        <input type={showSecrets ? "text" : "password"} name="googleClientSecret" value={settings.googleClientSecret} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-600 font-mono" />
      </div>
    </section>
  );
};

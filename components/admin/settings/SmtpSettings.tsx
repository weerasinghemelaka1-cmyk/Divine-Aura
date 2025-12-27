
import React from 'react';
import { Mail } from 'lucide-react';
import { SanctumSettings } from '../../../types';

interface SmtpSettingsProps {
  settings: SanctumSettings;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const SmtpSettings: React.FC<SmtpSettingsProps> = ({ settings, onChange }) => {
  return (
    <section className="bg-[#0B0B0E] border border-gray-900 p-6 rounded-[28px] shadow-lg">
      <h4 className="text-sm font-serif text-white mb-6 flex items-center gap-3"><Mail size={16} className="text-[#D4AF37]" /> Mail Protocol (SMTP)</h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block">SMTP Host</label>
          <input name="smtpHost" value={settings.smtpHost} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-500" />
        </div>
        <div>
          <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block">SMTP User</label>
          <input name="smtpUser" value={settings.smtpUser} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-500" />
        </div>
        <div>
          <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block">Verification Subject</label>
          <input name="verificationEmailSubject" value={settings.verificationEmailSubject} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-500" />
        </div>
      </div>
    </section>
  );
};

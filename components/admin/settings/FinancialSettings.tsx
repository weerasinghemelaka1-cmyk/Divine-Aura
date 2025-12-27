
import React from 'react';
import { Landmark } from 'lucide-react';
import { SanctumSettings } from '../../../types';

interface FinancialSettingsProps {
  settings: SanctumSettings;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const FinancialSettings: React.FC<FinancialSettingsProps> = ({ settings, onChange }) => {
  return (
    <section className="bg-[#0B0B0E] border border-gray-900 p-6 rounded-[28px] shadow-lg space-y-4">
      <h4 className="text-sm font-serif text-white flex items-center gap-3"><Landmark size={16} className="text-[#D4AF37]" /> Exchange Registry</h4>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block">Bank Name</label>
          <input name="bankName" value={settings.bankName} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-500" />
        </div>
        <div>
          <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block">Acc Number</label>
          <input name="accountNumber" value={settings.accountNumber} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-500 font-mono" />
        </div>
        <div>
          <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block">Acc Holder</label>
          <input name="accountHolder" value={settings.accountHolder} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-500" />
        </div>
        <div>
          <label className="text-[8px] font-black uppercase text-gray-700 mb-2 block">PayPal Email</label>
          <input name="paypalEmail" value={settings.paypalEmail} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-500" />
        </div>
      </div>
    </section>
  );
};

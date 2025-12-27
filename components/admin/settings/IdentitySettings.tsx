
import React, { useRef } from 'react';
import { ImageIcon, Upload, AlertCircle } from 'lucide-react';
import { SanctumSettings } from '../../../types';

interface IdentitySettingsProps {
  settings: SanctumSettings;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  setSettings: React.Dispatch<React.SetStateAction<SanctumSettings>>;
}

export const IdentitySettings: React.FC<IdentitySettingsProps> = ({ settings, onChange, setSettings }) => {
  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Safety check: Don't allow extremely large files that could break localStorage
      if (file.size > 2 * 1024 * 1024) {
        alert("This vision is too large for the sanctuary's memory (Max 2MB). Please use a smaller image to prevent archive corruption.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setSettings(prev => ({ ...prev, logoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="bg-[#0B0B0E] border border-gray-900 p-6 rounded-[28px] space-y-5 shadow-lg">
      <h4 className="text-sm font-serif text-white flex items-center gap-3"><ImageIcon size={16} className="text-[#D4AF37]" /> Core Identity</h4>
      <div className="flex gap-5 items-center">
        <div className="relative group w-20 h-20 shrink-0 shadow-xl border border-gray-800 rounded-xl overflow-hidden bg-black flex items-center justify-center">
          {settings.logoUrl ? (
             <img src={settings.logoUrl} className="w-full h-full object-cover" alt="Current Logo" />
          ) : (
             <ImageIcon className="text-gray-800" size={32} />
          )}
          <label className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-all">
            <Upload size={18} className="text-[#D4AF37]" />
            <input ref={logoInputRef} type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
          </label>
        </div>
        <div className="flex-1 space-y-3">
          <label className="text-[8px] font-black uppercase text-gray-700 tracking-widest">Logo Endpoint</label>
          <input name="logoUrl" value={settings.logoUrl} onChange={onChange} className="w-full bg-black border border-gray-800 rounded-lg px-3 py-2 text-[10px] text-gray-500 font-mono focus:border-[#D4AF37] outline-none" />
          <div className="flex items-center gap-2 text-[9px] text-gray-600">
             <AlertCircle size={10} />
             <span>Uploading a smaller file (under 1MB) is recommended for stability.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

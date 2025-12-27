
import React, { useState } from 'react';
import { Filter, RefreshCw, Sparkles, Check, Square, CheckSquare, Loader2, X, Search } from 'lucide-react';
import { Product, User } from '../../types';
import { GoogleGenAI, Type } from "@google/genai";

interface AdminGalleryProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  users: User[];
}

export const AdminGallery: React.FC<AdminGalleryProps> = ({ products, setProducts, users }) => {
  const [subTab, setSubTab] = useState<'site' | 'clients'>('site');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isBulkForging, setIsBulkForging] = useState(false);
  const [isForgingId, setIsForgingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [metadataModalTarget, setMetadataModalTarget] = useState<Product | null>(null);

  const galleryItems = subTab === 'site' 
    ? products.map(p => ({ id: p.id, url: p.image, name: p.name, alt: p.imageAlt, data: p }))
    : users.filter(u => u.profileImageUrl).map(u => ({ id: u.id, url: u.profileImageUrl!, name: u.name, alt: '', data: null }));

  const filteredItems = galleryItems.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBulkForge = async () => {
    let targets = products.filter(p => selectedIds.includes(p.id) || (!selectedIds.length && !p.imageAlt));
    if (targets.length === 0) return alert("Nothing to forge.");
    setIsBulkForging(true);
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      for (const t of targets) {
        setIsForgingId(t.id);
        const res = await ai.models.generateContent({ 
          model: 'gemini-3-flash-preview', 
          contents: `Generate a concise SEO alt-text for the Tarot asset "${t.name}".`,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: { alt: { type: Type.STRING } },
              required: ["alt"]
            }
          }
        });
        const data = JSON.parse(res.text || '{"alt": "Divine Tarot Asset"}');
        setProducts(prev => prev.map(p => p.id === t.id ? { ...p, imageAlt: data.alt } : p));
      }
      setSelectedIds([]);
    } catch (e) { console.error(e); } finally { setIsBulkForging(false); setIsForgingId(null); }
  };

  const selectAll = () => setSelectedIds(filteredItems.map(i => i.id));
  const clearSelection = () => setSelectedIds([]);

  return (
    <div className="p-12 animate-reveal-up max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
        <div className="flex items-center gap-6">
          <div className="flex gap-4 mr-8">
            {(['site', 'clients'] as const).map(t => (
              <button key={t} onClick={() => setSubTab(t)} className={`px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] transition-all ${subTab === t ? 'bg-[#D4AF37] text-black shadow-2xl shadow-[#D4AF37]/20' : 'bg-white/5 text-gray-500 hover:text-white'}`}>{t === 'site' ? 'OFFERINGS' : 'CLIENTS'}</button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-600" size={20} />
            <input type="text" placeholder="Search archive..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="bg-black border border-gray-800 rounded-3xl pl-14 pr-8 py-4 text-sm text-white focus:border-[#D4AF37] outline-none transition-all w-80 shadow-inner" />
          </div>
        </div>
        
        <button disabled={isBulkForging} onClick={handleBulkForge} className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-10 h-[56px] rounded-[24px] text-[11px] font-black uppercase tracking-[0.3em] flex items-center gap-3 hover:bg-emerald-500 hover:text-black transition-all shadow-2xl">{isBulkForging ? <RefreshCw size={18} className="animate-spin" /> : <Sparkles size={18} />} AI FORGE ALT-TEXT</button>
      </div>

      <div className="flex gap-10 mb-10 text-[12px] font-black uppercase tracking-[0.4em] text-gray-600">
        <button onClick={selectAll} className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors"><CheckSquare size={20} /> SELECT ALL</button>
        <button onClick={clearSelection} className="flex items-center gap-3 hover:text-red-500 transition-colors"><Square size={20} /> CLEAR</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-10">
        {filteredItems.map(item => (
          <div key={item.id} className={`group relative aspect-square rounded-[40px] overflow-hidden border bg-[#0B0B0E] cursor-pointer shadow-2xl transition-all duration-700 ${selectedIds.includes(item.id) ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]' : 'border-gray-900 hover:border-[#D4AF37]/40'}`}>
            <img src={item.url} onClick={() => item.data ? setMetadataModalTarget(item.data) : null} className={`w-full h-full object-cover transition-all duration-1000 ${selectedIds.includes(item.id) ? 'opacity-100 scale-105' : 'opacity-60 group-hover:opacity-100 group-hover:scale-105'}`} />
            
            <div 
              onClick={(e) => { 
                e.stopPropagation(); 
                const exists = selectedIds.includes(item.id); 
                setSelectedIds(exists ? selectedIds.filter(x => x !== item.id) : [...selectedIds, item.id]); 
              }} 
              className={`absolute top-6 left-6 w-8 h-8 rounded-2xl border-2 z-30 flex items-center justify-center transition-all shadow-2xl ${selectedIds.includes(item.id) ? 'bg-[#D4AF37] border-[#D4AF37]' : 'bg-black/60 border-white/20 opacity-0 group-hover:opacity-100'}`}
            >
              {selectedIds.includes(item.id) && <Check size={18} className="text-black" strokeWidth={4} />}
            </div>

            <div className="absolute inset-x-0 bottom-0 p-6 bg-black/95 backdrop-blur-xl translate-y-full group-hover:translate-y-0 transition-transform duration-700 border-t border-white/5">
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37] truncate mb-1">{item.name}</p>
               <p className="text-[9px] text-gray-600 truncate italic">{item.alt || 'Untagged Manifest'}</p>
            </div>

            {isForgingId === item.id && <div className="absolute inset-0 bg-black/70 flex items-center justify-center backdrop-blur-xl"><Loader2 className="animate-spin text-[#D4AF37]" size={48} /></div>}
          </div>
        ))}
      </div>

      {metadataModalTarget && (
        <div className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-8" onClick={() => setMetadataModalTarget(null)}>
          <div className="bg-[#111115] border border-gray-900 rounded-[56px] w-full max-w-xl p-16 animate-reveal-up shadow-[0_0_120px_rgba(0,0,0,1)] relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setMetadataModalTarget(null)} className="absolute top-12 right-12 text-gray-500 hover:text-white p-2 transition-colors"><X size={32} /></button>
            <div className="flex items-center gap-8 mb-12">
              <div className="w-24 h-24 rounded-[32px] overflow-hidden border-2 border-[#D4AF37]/40 shadow-2xl"><img src={metadataModalTarget.image} className="w-full h-full object-cover" /></div>
              <div><h3 className="text-3xl font-serif text-white">Metadata Manifest</h3><p className="text-[11px] font-black text-[#D4AF37] uppercase tracking-[0.4em] mt-2">{metadataModalTarget.name}</p></div>
            </div>
            <div className="space-y-10">
              <div>
                <label className="text-[11px] text-gray-600 uppercase font-black tracking-widest block mb-4">Divine Alt-Text Mapping</label>
                <textarea value={metadataModalTarget.imageAlt || ''} onChange={(e) => { const v = e.target.value; setProducts(prev => prev.map(p => p.id === metadataModalTarget.id ? { ...p, imageAlt: v } : p)); setMetadataModalTarget(p => p ? { ...p, imageAlt: v } : null); }} className="w-full bg-black border border-gray-800 rounded-[32px] px-8 py-6 text-sm h-40 resize-none text-gray-300 focus:border-[#D4AF37] outline-none transition-all leading-relaxed" placeholder="Enter SEO anchor text..." />
              </div>
              <button onClick={() => setMetadataModalTarget(null)} className="w-full bg-[#D4AF37] text-black py-6 rounded-3xl font-black text-[12px] tracking-[0.5em] uppercase hover:scale-[1.03] transition-all shadow-2xl">SYNC METADATA</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

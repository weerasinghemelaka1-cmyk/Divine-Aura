
import React, { useState, useRef } from 'react';
import { Plus, Edit3, Trash2, Upload, X, Loader2, Sparkles, Code, Image as ImageIcon } from 'lucide-react';
import { Product } from '../../types';
import { GoogleGenAI, Type } from "@google/genai";

interface AdminProductsProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

export const AdminProducts: React.FC<AdminProductsProps> = ({ products, setProducts }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isGenerating, setIsGenerating] = useState<'all' | null>(null);
  const productImgInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: '', price: '', description: '', image: '', imageAlt: '', category: 'General', 
    metaTitle: '', metaDescription: '', schemaMarkup: ''
  });

  const openModal = (p?: Product) => {
    if (p) {
      setEditingProduct(p);
      setForm({
        name: p.name, price: p.price.toString(), description: p.description, image: p.image,
        imageAlt: p.imageAlt || '', category: p.category || 'General', 
        metaTitle: p.metaTitle || '', metaDescription: p.metaDescription || '',
        schemaMarkup: p.schemaMarkup || ''
      });
    } else {
      setEditingProduct(null);
      setForm({ name: '', price: '', description: '', image: '', imageAlt: '', category: 'General', metaTitle: '', metaDescription: '', schemaMarkup: '' });
    }
    setIsModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTotalForge = async () => {
    if (!form.name || !form.description) return alert("Manifest details required for the Oracle.");
    setIsGenerating('all');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Act as a Tarot SEO Oracle. For the tarot reading "${form.name}" (Description: "${form.description}"), generate: 1. SEO Title, 2. SEO Description, 3. Image Alt text, 4. Full JSON-LD Product Schema including AggregateRating and Offers (Price: ${form.price}).`,
        config: { 
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              metaTitle: { type: Type.STRING },
              metaDescription: { type: Type.STRING },
              imageAlt: { type: Type.STRING },
              jsonLd: { type: Type.STRING, description: "Full stringified JSON-LD script content" }
            },
            required: ["metaTitle", "metaDescription", "imageAlt", "jsonLd"]
          }
        }
      });
      const data = JSON.parse(response.text || '{}');
      setForm(prev => ({ 
        ...prev, 
        metaTitle: data.metaTitle, 
        metaDescription: data.metaDescription, 
        imageAlt: data.imageAlt,
        schemaMarkup: data.jsonLd
      }));
    } catch (e) { 
      console.error(e); 
      alert("The Oracle is currently disconnected from the ether.");
    } finally { setIsGenerating(null); }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data: Product = { 
      ...editingProduct, 
      id: editingProduct?.id || `p-${Date.now()}`, 
      name: form.name, 
      price: parseFloat(form.price), 
      description: form.description, 
      image: form.image, 
      imageAlt: form.imageAlt, 
      category: form.category, 
      metaTitle: form.metaTitle, 
      metaDescription: form.metaDescription,
      schemaMarkup: form.schemaMarkup,
      reviews: editingProduct?.reviews || [] 
    };
    setProducts(prev => editingProduct ? prev.map(p => p.id === editingProduct.id ? data : p) : [...prev, data]);
    setIsModalOpen(false);
  };

  return (
    <div className="p-12 animate-reveal-up max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-12">
        <h3 className="text-4xl font-serif text-white">Divine Offerings</h3>
        <button onClick={() => openModal()} className="bg-[#D4AF37] text-black px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] flex items-center gap-3 hover:scale-105 transition-all shadow-2xl shadow-[#D4AF37]/20"><Plus size={20} /> NEW ASSET</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {products.map(p => (
          <div key={p.id} className="bg-[#0B0B0E] border border-gray-900 rounded-[40px] p-8 hover:border-[#D4AF37]/40 transition-all flex flex-col group shadow-2xl">
            <div className="aspect-video rounded-3xl overflow-hidden mb-8 border border-gray-800 relative shadow-inner">
              <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                <button onClick={() => openModal(p)} className="p-4 bg-black/60 backdrop-blur-md rounded-2xl text-[#D4AF37] border border-[#D4AF37]/20 hover:bg-[#D4AF37] hover:text-black transition-all shadow-xl"><Edit3 size={18} /></button>
                <button onClick={() => setProducts(x => x.filter(y => y.id !== p.id))} className="p-4 bg-black/60 backdrop-blur-md rounded-2xl text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-xl"><Trash2 size={18} /></button>
              </div>
            </div>
            <h4 className="text-2xl font-serif mb-3 text-white truncate">{p.name}</h4>
            <div className="flex gap-2 mb-6">
               {p.schemaMarkup ? <span className="bg-emerald-500/10 text-emerald-400 text-[9px] px-2.5 py-1 rounded-lg border border-emerald-500/20 font-black tracking-widest uppercase">SCHEMA ACTIVE</span> : <span className="bg-red-500/10 text-red-400 text-[9px] px-2.5 py-1 rounded-lg border border-red-500/20 font-black tracking-widest uppercase">NO SCHEMA</span>}
            </div>
            <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-900">
              <span className="text-[#D4AF37] font-serif text-2xl">Rs. {p.price.toLocaleString()}</span>
              <span className="text-[10px] text-gray-600 uppercase font-black tracking-widest">{p.category}</span>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6 text-white overflow-y-auto" onClick={() => setIsModalOpen(false)}>
          <div className="bg-[#111115] border border-gray-900 rounded-[48px] w-full max-w-4xl p-12 animate-reveal-up relative shadow-2xl h-[85vh] overflow-y-auto custom-scrollbar" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setIsModalOpen(false)} className="absolute top-10 right-10 text-gray-500 hover:text-[#D4AF37] p-2 transition-colors"><X size={32} /></button>
            
            <h3 className="text-4xl font-serif text-white mb-12">{editingProduct ? 'Refine Manifest' : 'New Divine Offering'}</h3>

            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-8">
                  <h4 className="text-sm font-black uppercase tracking-[0.4em] text-[#D4AF37] border-l-4 border-[#D4AF37] pl-4">Core Archive</h4>
                  
                  {/* VISION SECTION (IMAGE) */}
                  <div className="col-span-full">
                    <label className="text-[10px] text-gray-600 uppercase tracking-widest mb-3 block font-black">Sacred Vision (Product Image)</label>
                    <div className="flex items-center gap-6">
                      <div className="w-24 h-24 rounded-3xl border border-gray-800 bg-black overflow-hidden relative group shrink-0">
                        {form.image ? (
                          <img src={form.image} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-700">
                            <ImageIcon size={32} />
                          </div>
                        )}
                        <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-all">
                          <Upload size={20} className="text-[#D4AF37]" />
                          <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                        </label>
                      </div>
                      <div className="flex-1 space-y-2">
                        <input 
                          placeholder="Image URL (Direct Link)" 
                          value={form.image} 
                          onChange={(e) => setForm({...form, image: e.target.value})}
                          className="w-full bg-black border border-gray-800 rounded-2xl px-5 py-3 focus:border-[#D4AF37] outline-none text-[10px] text-gray-500 font-mono"
                        />
                        <p className="text-[8px] text-gray-600 uppercase tracking-widest italic font-black">Click image to upload or paste a high-quality vision URL.</p>
                      </div>
                    </div>
                  </div>

                  <div><label className="text-[10px] text-gray-600 uppercase tracking-widest mb-3 block font-black">Manifest Name</label><input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full bg-black border border-gray-800 rounded-2xl px-6 py-5 focus:border-[#D4AF37] outline-none text-sm text-gray-300 transition-all" /></div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div><label className="text-[10px] text-gray-600 uppercase tracking-widest mb-3 block font-black">Price (LKR)</label><input required type="number" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} className="w-full bg-black border border-gray-800 rounded-2xl px-6 py-5 focus:border-[#D4AF37] outline-none text-sm text-gray-300" /></div>
                    <div><label className="text-[10px] text-gray-600 uppercase tracking-widest mb-3 block font-black">Category</label><input value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} className="w-full bg-black border border-gray-800 rounded-2xl px-6 py-5 focus:border-[#D4AF37] outline-none text-sm text-gray-300" /></div>
                  </div>
                  <div><label className="text-[10px] text-gray-600 uppercase tracking-widest mb-3 block font-black">Interpretation Pathway (Description)</label><textarea required value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} className="w-full bg-black border border-gray-800 rounded-2xl px-6 py-5 focus:border-[#D4AF37] outline-none text-sm h-40 resize-none text-gray-300 leading-relaxed" /></div>
                </div>

                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-black uppercase tracking-[0.4em] text-cyan-400 border-l-4 border-cyan-400 pl-4">SEO Dominance</h4>
                    <button type="button" onClick={handleTotalForge} disabled={!!isGenerating} className="bg-emerald-500/10 text-emerald-400 px-6 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest border border-emerald-500/20 hover:bg-emerald-500 hover:text-black transition-all shadow-xl">{isGenerating ? <Loader2 className="animate-spin" size={14} /> : <Sparkles size={14} />} AUTO-FORGE SEO</button>
                  </div>
                  <div><label className="text-[10px] text-gray-600 uppercase tracking-widest mb-3 block font-black">Meta Title</label><input value={form.metaTitle} onChange={e => setForm({...form, metaTitle: e.target.value})} className="w-full bg-black border border-gray-800 rounded-2xl px-6 py-5 text-sm text-gray-300 focus:border-[#D4AF37]" /></div>
                  <div><label className="text-[10px] text-gray-600 uppercase tracking-widest mb-3 block font-black">Meta Description</label><textarea value={form.metaDescription} onChange={e => setForm({...form, metaDescription: e.target.value})} className="w-full bg-black border border-gray-800 rounded-2xl px-6 py-5 text-sm h-28 resize-none text-gray-300 focus:border-[#D4AF37]" /></div>
                  <div><label className="text-[10px] text-gray-600 uppercase tracking-widest mb-3 block font-black">Image Alt</label><input value={form.imageAlt} onChange={e => setForm({...form, imageAlt: e.target.value})} className="w-full bg-black border border-gray-800 rounded-2xl px-6 py-5 text-sm text-gray-300 focus:border-[#D4AF37]" /></div>
                </div>
              </div>

              <div className="pt-12 border-t border-gray-900 space-y-8">
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-[#D4AF37]/10 rounded-2xl border border-[#D4AF37]/20"><Code className="text-[#D4AF37]" size={28} /></div>
                  <div>
                    <h4 className="text-2xl font-serif text-white">JSON-LD Schema Vault</h4>
                    <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest mt-1">Direct Google Injection Script</p>
                  </div>
                </div>
                <textarea 
                  value={form.schemaMarkup} 
                  onChange={e => setForm({...form, schemaMarkup: e.target.value})} 
                  placeholder="The AI will generate your structured data here to ensure you dominate Google rankings..."
                  className="w-full bg-black border border-gray-800 rounded-[32px] p-10 text-xs font-mono text-emerald-500 h-80 resize-none outline-none focus:border-[#D4AF37] shadow-inner transition-all" 
                />
              </div>
              
              <button type="submit" className="w-full bg-[#D4AF37] text-black py-7 rounded-[32px] font-black text-[13px] tracking-[0.5em] uppercase hover:scale-[1.01] active:scale-95 transition-all shadow-2xl">COMMIT TO DIVINE ARCHIVE</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

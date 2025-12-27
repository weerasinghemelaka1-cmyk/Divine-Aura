import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, FileText, Edit3, ImageIcon, CreditCard, Sparkles, Loader2, User, X, Upload, Wand2, Plus, Trash2, MapPin, Globe, CheckCircle, CheckCircle2, Download } from 'lucide-react';
import { Order, OrderStatus } from '../../../types';
import { GoogleGenAI, Type } from "@google/genai";

interface OrderInspectorProps {
  order: Order;
  onClose: () => void;
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

export const OrderInspector: React.FC<OrderInspectorProps> = ({ order: initialOrder, onClose, setOrders }) => {
  const [localOrder, setLocalOrder] = useState<Order>(initialOrder);
  const [isForgingImage, setIsForgingImage] = useState(false);
  const [zoomedImg, setZoomedImg] = useState<string | null>(null);
  
  const readingResultInputRef = useRef<HTMLInputElement>(null);
  const spreadImgInputRef = useRef<HTMLInputElement>(null);

  const readingImages = localOrder.readingImages || [];

  // Synchronize local changes back to the main orders registry
  useEffect(() => {
    setOrders(prev => prev.map(o => o.id === localOrder.id ? localOrder : o));
  }, [localOrder, setOrders]);

  const handleStatusChange = (newStatus: OrderStatus) => {
    setLocalOrder(prev => ({ ...prev, status: newStatus }));
  };

  const handleMarkAsPaid = () => {
    handleStatusChange(OrderStatus.PAID);
    alert("Exchange confirmed. The Seeker's sanctuary has been updated.");
  };

  const handleForgeVisual = async () => {
    setIsForgingImage(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { text: `A high-end, mystical, cinematic tarot card spread on an obsidian altar. The reading is about ${localOrder.productName} for ${localOrder.customerName}. Celestial lighting, gold dust particles, deep purple and midnight blue aura.` }
          ]
        },
        config: {
          imageConfig: { aspectRatio: "1:1" }
        }
      });
      
      let generatedBase64 = '';
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          generatedBase64 = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }

      if (generatedBase64) {
        setLocalOrder(prev => ({ 
          ...prev, 
          readingImages: [...(prev.readingImages || []), generatedBase64] 
        }));
      }
    } catch (e) {
      console.error("Forge Error:", e);
      alert("The astral plane is too clouded for a visual manifestation right now.");
    } finally {
      setIsForgingImage(false);
    }
  };

  const handleFileUpload = (type: 'result' | 'spread', e: React.ChangeEvent<HTMLInputElement>) => {
    const target = e.target;
    const file = target.files?.[0];
    if (!file) return;

    // Optional: Size check for LocalStorage safety (approx 4MB limit for base64)
    if (file.size > 4 * 1024 * 1024) {
      alert("The file exceeds the cosmic size limit (4MB). Please optimize the document before uploading.");
      target.value = '';
      return;
    }

    const reader = new FileReader();
    
    reader.onloadstart = () => {
      console.log(`Starting upload for: ${file.name} (${type})`);
    };

    reader.onerror = () => {
      console.error("FileReader error occurred");
      alert("The Oracle could not read this file. It may be corrupted.");
    };

    reader.onload = (event) => {
      const resultUrl = event.target?.result as string;
      if (!resultUrl) {
        alert("File reading resulted in an empty manifest.");
        return;
      }

      if (type === 'result') {
        setLocalOrder(prev => ({ 
          ...prev, 
          pdfUrl: resultUrl, 
          status: OrderStatus.COMPLETED 
        }));
        alert("The Divine Manifest has been uploaded and finalized.");
      } else {
        setLocalOrder(prev => ({ 
          ...prev, 
          readingImages: [...(prev.readingImages || []), resultUrl] 
        }));
      }
      
      // Reset input value so the same file can be uploaded again if needed
      target.value = '';
    };

    reader.readAsDataURL(file);
  };

  const removeReadingImage = (index: number) => {
    setLocalOrder(prev => ({
      ...prev,
      readingImages: (prev.readingImages || []).filter((_, i) => i !== index)
    }));
  };

  const getStatusStyle = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.COMPLETED: return 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5';
      case OrderStatus.PAID: return 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5';
      case OrderStatus.PROCESSING: return 'text-indigo-400 border-indigo-500/20 bg-indigo-500/5';
      case OrderStatus.AWAITING_PAYMENT: return 'text-amber-400 border-amber-500/20 bg-amber-500/5';
      case OrderStatus.CANCELLED: return 'text-red-400 border-red-500/20 bg-red-500/5';
      default: return 'text-gray-500 border-gray-800 bg-gray-900/40';
    }
  };

  const isPdf = (url: string) => url?.startsWith('data:application/pdf') || url?.toLowerCase().endsWith('.pdf');

  const processBase64File = async (dataUrl: string, action: 'view' | 'download', filename?: string) => {
    try {
      if (!dataUrl.startsWith('data:')) {
        if (action === 'view') window.open(dataUrl, '_blank');
        else {
          const link = document.createElement('a');
          link.href = dataUrl;
          link.download = filename || 'divine-manifest';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
        return;
      }

      const response = await fetch(dataUrl);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      
      if (action === 'view') {
        window.open(blobUrl, '_blank');
      } else {
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = filename || 'divine-manifest';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      
      setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
    } catch (err) {
      console.error("File processing error:", err);
      alert("The digital manifest is currently inaccessible.");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-3xl flex items-center justify-center p-4 lg:p-8 overflow-y-auto">
      <div className="bg-[#0B0B0E] border border-gray-900 rounded-[48px] w-full max-w-6xl max-h-[95vh] overflow-y-auto p-8 lg:p-16 relative shadow-[0_0_120px_rgba(0,0,0,0.9)] animate-reveal-up custom-scrollbar">
        <button onClick={onClose} className="flex items-center gap-3 text-gray-600 hover:text-white mb-10 text-[10px] font-black uppercase tracking-[0.4em] transition-all">
          <ArrowLeft size={16} /> RETURN TO REGISTRY
        </button>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-gray-900 pb-10">
              <div>
                 <h3 className="text-4xl font-serif text-white mb-2">{localOrder.customerName}</h3>
                 <p className="text-[10px] text-gray-700 uppercase font-black tracking-[0.3em]">REF ID: #{localOrder.id}</p>
              </div>
              
              <div className="flex items-center gap-4">
                {localOrder.status === OrderStatus.AWAITING_PAYMENT && (
                  <button 
                    onClick={handleMarkAsPaid}
                    className="bg-emerald-500 text-black px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-xl flex items-center gap-2"
                  >
                    <CheckCircle2 size={16} /> CONFIRM PAYMENT
                  </button>
                )}
                <div className="flex flex-col items-end gap-3">
                  <label className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Update Order Status</label>
                  <select 
                    value={localOrder.status} 
                    onChange={(e) => handleStatusChange(e.target.value as OrderStatus)}
                    className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border bg-black focus:outline-none transition-all cursor-pointer ${getStatusStyle(localOrder.status)}`}
                  >
                    {Object.values(OrderStatus).map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-black/60 border border-gray-900 p-8 rounded-[32px] space-y-4">
                 <p className="text-[9px] text-gray-700 uppercase font-black tracking-widest mb-2 flex items-center gap-2">
                   <User size={12} /> Identity Details
                 </p>
                 <div className="space-y-3">
                    <div className="flex justify-between text-xs"><span className="text-gray-600">Email:</span> <span className="text-gray-300">{localOrder.email}</span></div>
                    <div className="flex justify-between text-xs"><span className="text-gray-600">Job:</span> <span className="text-gray-300">{localOrder.job}</span></div>
                    <div className="flex justify-between text-xs"><span className="text-gray-600">Status:</span> <span className="text-gray-300">{localOrder.maritalStatus}</span></div>
                    <div className="flex justify-between text-xs"><span className="text-gray-600">Whatsapp:</span> <span className="text-gray-300 font-mono">{localOrder.whatsapp}</span></div>
                    <div className="flex items-start justify-between text-xs gap-4">
                      <span className="text-gray-600 flex items-center gap-1 shrink-0"><MapPin size={12} /> Address:</span> 
                      <span className="text-gray-400 text-right leading-relaxed">{localOrder.address}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600 flex items-center gap-1"><Globe size={12} /> Country:</span> 
                      <span className="text-gray-300">{localOrder.country}</span>
                    </div>
                 </div>
              </div>
              
              <div className="bg-black/60 border border-gray-900 p-8 rounded-[32px] space-y-4">
                 <p className="text-[9px] text-gray-700 uppercase font-black tracking-widest mb-2 flex items-center gap-2">
                   <Sparkles size={12} /> Reading Context
                 </p>
                 <div className="space-y-3">
                    <div className="flex justify-between text-xs"><span className="text-gray-600">Product:</span> <span className="text-white font-serif">{localOrder.productName}</span></div>
                    <div className="flex justify-between text-xs"><span className="text-gray-600">Exchange:</span> <span className="text-[#D4AF37] font-bold">{localOrder.price.toLocaleString()} LKR</span></div>
                    <div className="flex justify-between text-xs"><span className="text-gray-600">Speed:</span> <span className="text-cyan-400 font-black uppercase">{localOrder.deliverySpeed}</span></div>
                 </div>
              </div>
            </div>

            <div className="bg-black/60 border border-gray-900 rounded-[40px] p-10 shadow-2xl space-y-8">
              <div className="flex items-center justify-between">
                <h4 className="text-2xl font-serif text-white">Final Reading Manifest</h4>
                <div className="flex items-center gap-2">
                   {localOrder.pdfUrl && <span className="text-emerald-400 text-[8px] font-black uppercase tracking-widest flex items-center gap-1 border border-emerald-500/20 px-2 py-1 rounded-lg bg-emerald-500/5"><CheckCircle size={10} /> Manifested</span>}
                </div>
              </div>
              
              {localOrder.pdfUrl ? (
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-6 bg-[#1A102D]/20 p-6 rounded-[24px] border border-[#D4AF37]/10 shadow-inner group">
                    <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center border border-gray-800 text-[#D4AF37]">
                       <FileText size={32} />
                    </div>
                    <div className="flex-1">
                       <span className="text-[10px] font-black tracking-[0.2em] text-white uppercase">Divine Reading Document</span>
                       <p className="text-[9px] text-gray-500 italic mt-1 truncate max-w-[300px]">Reading is now visible in the Seeker's sanctuary.</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => processBase64File(localOrder.pdfUrl!, 'view')} className="bg-[#D4AF37] text-black px-6 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-2 hover:scale-105 transition-all shadow-xl">VIEW FILE</button>
                      <button onClick={() => readingResultInputRef.current?.click()} className="text-gray-600 hover:text-white p-2.5 border border-gray-800 rounded-xl transition-all" title="Re-upload">
                        <Edit3 size={16} />
                      </button>
                    </div>
                  </div>
                  {!isPdf(localOrder.pdfUrl) && localOrder.pdfUrl.startsWith('data:image/') && (
                    <div className="p-4 bg-black border border-gray-800 rounded-2xl">
                       <p className="text-[8px] text-gray-600 uppercase mb-2">Image Preview:</p>
                       <img src={localOrder.pdfUrl} className="h-32 rounded-lg cursor-pointer hover:opacity-80" onClick={() => setZoomedImg(localOrder.pdfUrl!)} />
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-16 border-2 border-dashed border-gray-800 rounded-[32px] bg-black/20 hover:border-[#D4AF37]/30 transition-all group">
                  <div className="mb-6 flex justify-center">
                    <div className="p-4 bg-gray-900 rounded-full text-gray-700 group-hover:text-[#D4AF37] transition-all">
                       <Upload size={32} />
                    </div>
                  </div>
                  <button onClick={() => readingResultInputRef.current?.click()} className="bg-[#D4AF37] text-black px-12 py-5 rounded-2xl font-black text-[10px] tracking-[0.4em] uppercase hover:scale-105 transition-all shadow-xl">UPLOAD FINAL READING</button>
                  <p className="text-[9px] text-gray-700 font-black mt-6 uppercase tracking-widest">(ACCEPTED: PDF OR IMAGE)</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <section className="bg-black/60 border border-gray-900 rounded-[32px] p-8">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-widest flex items-center gap-3"><ImageIcon size={14} /> Sacred Spread Gallery</h4>
                <div className="flex gap-2">
                  <button 
                    onClick={handleForgeVisual}
                    disabled={isForgingImage}
                    className="p-2 text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-all"
                    title="Forge Oracle Visual"
                  >
                    {isForgingImage ? <Loader2 className="animate-spin" size={14} /> : <Wand2 size={14} />}
                  </button>
                  <button onClick={() => spreadImgInputRef.current?.click()} className="p-2 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition-all" title="Upload Card Photo">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                {readingImages.map((img, idx) => (
                  <div key={idx} className="relative group aspect-square rounded-xl overflow-hidden border border-gray-800 shadow-inner bg-black">
                    <img src={img} className="w-full h-full object-cover cursor-pointer hover:scale-110 transition-transform duration-700" onClick={() => setZoomedImg(img)} />
                    <button 
                      onClick={() => removeReadingImage(idx)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:bg-red-600"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
                <button 
                  onClick={() => spreadImgInputRef.current?.click()}
                  className="aspect-square rounded-xl border-2 border-dashed border-gray-800 flex flex-col items-center justify-center text-gray-700 hover:border-[#D4AF37]/40 hover:text-[#D4AF37] transition-all bg-black"
                >
                  <Plus size={20} />
                  <span className="text-[8px] font-black uppercase mt-1">ADD PHOTO</span>
                </button>
              </div>
            </section>

            <section className="bg-black/60 border border-gray-900 rounded-[32px] p-8">
              <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-widest mb-4 flex items-center gap-3"><User size={14} /> Aura Anchor (Selfie)</h4>
              <div className="aspect-square rounded-[24px] overflow-hidden border border-gray-800 bg-gray-900/40 cursor-pointer shadow-inner hover:border-[#D4AF37]/30 transition-all group" onClick={() => localOrder.selfieUrl && setZoomedImg(localOrder.selfieUrl)}>
                {localOrder.selfieUrl ? (
                  <img src={localOrder.selfieUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-800 gap-2">
                    <ImageIcon size={32} />
                    <span className="text-[8px] font-black uppercase tracking-widest">No Aura Anchor</span>
                  </div>
                )}
              </div>
            </section>

            <section className="bg-black/60 border border-gray-900 rounded-[32px] p-8">
              <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-widest mb-4 flex items-center gap-3"><CreditCard size={14} /> Exchange Slip</h4>
              <div className="aspect-[4/3] rounded-[24px] overflow-hidden border border-gray-800 bg-gray-900/40 shadow-inner hover:border-[#D4AF37]/30 transition-all group relative">
                {localOrder.paymentSlipUrl ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-black/40 text-[#D4AF37] gap-3">
                    {isPdf(localOrder.paymentSlipUrl) ? <FileText size={48} /> : <img src={localOrder.paymentSlipUrl} className="w-full h-full object-cover" />}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-2 transition-opacity p-4">
                      <button onClick={() => processBase64File(localOrder.paymentSlipUrl!, 'view')} className="w-full text-[8px] font-black uppercase tracking-widest bg-[#D4AF37] text-black px-4 py-2 rounded-lg hover:scale-105 transition-all">VIEW MANIFEST</button>
                      <button onClick={() => processBase64File(localOrder.paymentSlipUrl!, 'download', `exchange-slip-${localOrder.id}`)} className="w-full text-[8px] font-black uppercase tracking-widest bg-white text-black px-4 py-2 rounded-lg hover:scale-105 transition-all flex items-center justify-center gap-2">
                        <Download size={10} /> DOWNLOAD
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-800 gap-2">
                    <CreditCard size={32} />
                    <span className="text-[8px] font-black uppercase tracking-widest">No Exchange Slip</span>
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* Hidden inputs moved to bottom for better stability */}
        <input 
          ref={readingResultInputRef} 
          type="file" 
          className="hidden" 
          accept="image/*,application/pdf" 
          onChange={(e) => handleFileUpload('result', e)} 
        />
        <input 
          ref={spreadImgInputRef} 
          type="file" 
          className="hidden" 
          accept="image/*" 
          onChange={(e) => handleFileUpload('spread', e)} 
        />
      </div>

      {zoomedImg && (
        <div className="fixed inset-0 z-[500] bg-black/98 flex items-center justify-center p-8 backdrop-blur-3xl animate-in fade-in duration-300" onClick={() => setZoomedImg(null)}>
          <button className="absolute top-8 right-8 text-white p-4 hover:bg-white/10 rounded-full transition-all" onClick={() => setZoomedImg(null)}>
            <X size={32} />
          </button>
          <img src={zoomedImg} className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl animate-reveal-up" />
        </div>
      )}
    </div>
  );
};
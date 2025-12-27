
import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { Order } from '../../types';
import { OrderTable } from './orders/OrderTable';
import { OrderInspector } from './orders/OrderInspector';

interface AdminOrdersProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

export const AdminOrders: React.FC<AdminOrdersProps> = ({ orders, setOrders }) => {
  const [inspectingOrder, setInspectingOrder] = useState<Order | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(order => 
    order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 lg:p-12 animate-reveal-up max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
         <div className="relative w-full max-w-xl">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-700" size={18} />
            <input 
              type="text" 
              placeholder="Search Divine Registry..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="bg-black border border-gray-900 rounded-2xl pl-14 pr-6 py-4 text-xs focus:outline-none focus:border-[#D4AF37] w-full text-white transition-all shadow-xl" 
            />
         </div>
         <div className="text-[9px] font-black text-gray-700 uppercase tracking-[0.3em] flex items-center gap-3">
            <Sparkles size={12} className="text-[#D4AF37]" /> {filteredOrders.length} ENTRIES ARCHIVED
         </div>
      </div>
      
      <OrderTable 
        orders={filteredOrders} 
        onInspect={setInspectingOrder} 
      />

      {inspectingOrder && (
        <OrderInspector 
          order={inspectingOrder} 
          onClose={() => setInspectingOrder(null)} 
          setOrders={setOrders} 
        />
      )}
    </div>
  );
};

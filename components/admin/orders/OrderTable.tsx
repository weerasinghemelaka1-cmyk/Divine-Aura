
import React from 'react';
import { User } from 'lucide-react';
import { Order, OrderStatus } from '../../../types';

interface OrderTableProps {
  orders: Order[];
  onInspect: (order: Order) => void;
}

export const OrderTable: React.FC<OrderTableProps> = ({ orders, onInspect }) => {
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

  return (
    <div className="bg-[#0B0B0E] border border-gray-900 rounded-[40px] overflow-hidden shadow-2xl">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left">
          <thead className="bg-gray-900/40 border-b border-gray-900">
            <tr>
              <th className="px-8 py-6 text-[9px] font-black uppercase tracking-[0.3em] text-gray-700">Seeker Identity</th>
              <th className="px-8 py-6 text-[9px] font-black uppercase tracking-[0.3em] text-gray-700">Sacred Offering</th>
              <th className="px-8 py-6 text-[9px] font-black uppercase tracking-[0.3em] text-gray-700">Resonance Status</th>
              <th className="px-8 py-6 text-[9px] font-black uppercase tracking-[0.3em] text-gray-700 text-right">Registry Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-900">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-8 py-20 text-center text-gray-700 italic font-serif">No records found in the current temporal loop.</td>
              </tr>
            ) : (
              orders.map(order => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-7">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-700">
                        <User size={18} />
                      </div>
                      <div>
                        <p className="font-serif text-lg text-white">{order.customerName}</p>
                        <p className="text-[9px] text-gray-600 font-mono">#{order.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-7">
                    <p className="text-xs text-gray-400 font-light italic truncate max-w-[200px]">{order.productName}</p>
                    <p className="text-[9px] text-[#D4AF37] font-black mt-1">{order.price.toLocaleString()} LKR</p>
                  </td>
                  <td className="px-8 py-7">
                    <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest border ${getStatusStyle(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-7 text-right">
                    <button 
                      onClick={() => onInspect(order)} 
                      className="text-[#D4AF37] hover:text-white text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:scale-105 border-b border-transparent hover:border-[#D4AF37]"
                    >
                      OPEN ARCHIVE
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

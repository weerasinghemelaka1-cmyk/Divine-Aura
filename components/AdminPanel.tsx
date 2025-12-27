
import React, { useState } from 'react';
import { Order, Product, User, SanctumSettings } from '../types';
import { AdminOrders } from './admin/AdminOrders';
import { AdminProducts } from './admin/AdminProducts';
import { AdminGallery } from './admin/AdminGallery';
import { AdminSettings } from './admin/AdminSettings';
import { UserInspector } from './admin/users/UserInspector';
import { Search, Sparkles } from 'lucide-react';

interface AdminPanelProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  settings: SanctumSettings;
  setSettings: React.Dispatch<React.SetStateAction<SanctumSettings>>;
  onLogout: () => void;
  activeTab: 'orders' | 'products' | 'clients' | 'gallery' | 'settings';
  setActiveTab: (tab: 'orders' | 'products' | 'clients' | 'gallery' | 'settings') => void;
  onUpdateUser: (user: User) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  orders, setOrders, products, setProducts, users, setUsers, settings, setSettings, activeTab, onUpdateUser
}) => {
  const [inspectingUser, setInspectingUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#060608]">
      {activeTab === 'orders' && <AdminOrders orders={orders} setOrders={setOrders} />}
      {activeTab === 'products' && <AdminProducts products={products} setProducts={setProducts} />}
      {activeTab === 'gallery' && <AdminGallery products={products} setProducts={setProducts} users={users} />}
      {activeTab === 'settings' && <AdminSettings settings={settings} setSettings={setSettings} />}
      {activeTab === 'clients' && (
        <div className="p-10 animate-reveal-up max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-4xl font-serif text-white">Soul Registry</h3>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700" size={18} />
              <input 
                type="text" 
                placeholder="Search Soul Registry..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-black border border-gray-900 rounded-2xl pl-12 pr-6 py-3 text-xs focus:border-[#D4AF37] outline-none transition-all w-80 text-white"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredUsers.map(user => (
              <div 
                key={user.id} 
                onClick={() => setInspectingUser(user)}
                className="bg-[#111115] border border-gray-900 rounded-[32px] p-8 flex items-center gap-6 shadow-xl hover:border-[#D4AF37]/40 cursor-pointer group transition-all"
              >
                <div className="w-16 h-16 rounded-2xl border border-gray-800 overflow-hidden group-hover:border-[#D4AF37]/30 transition-all">
                  <img src={user.profileImageUrl || 'https://via.placeholder.com/60'} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-xl font-serif text-white group-hover:text-[#D4AF37] transition-colors">{user.name}</h4>
                  <p className="text-xs text-gray-500">{user.email}</p>
                  <p className="text-[10px] text-gray-700 uppercase font-black tracking-widest mt-1">{user.country || 'Universal'}</p>
                </div>
              </div>
            ))}
            {filteredUsers.length === 0 && (
              <div className="col-span-full py-20 text-center bg-[#111115]/50 border border-dashed border-gray-900 rounded-[40px]">
                <p className="text-gray-600 font-serif italic">No souls found in this vibration.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {inspectingUser && (
        <UserInspector 
          user={inspectingUser} 
          onClose={() => setInspectingUser(null)} 
          onUpdate={(updated) => {
            setUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
            onUpdateUser(updated);
          }}
        />
      )}
    </div>
  );
};

export default AdminPanel;


import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  LayoutDashboard, 
  Compass,
  Lock,
  Instagram,
  Facebook,
  Mail,
  Home,
  LogOut,
  Users,
  Settings,
  Package,
  Globe,
  CheckCircle,
  ArrowRight,
  MessageCircle,
  X as CloseIcon,
  Sparkles as SparkleIcon,
  Image as ImageIcon
} from 'lucide-react';
import Hero from './components/Hero';
import ReadingShop from './components/ReadingShop';
import OrderForm from './components/OrderForm';
import Cart from './components/Cart';
import AdminPanel from './components/AdminPanel';
import AdminLogin from './components/AdminLogin';
import ProductDetailsModal from './components/ProductDetailsModal';
import Auth from './components/Auth';
import Profile from './components/Profile';
import FastDeliveryUpsell from './components/FastDeliveryUpsell';
import { Product, CartItem, Order, OrderStatus, DeliverySpeed, User, SanctumSettings } from './types';
import { PRODUCTS as INITIAL_PRODUCTS, DEFAULT_RATES } from './constants';

type ViewMode = 'client' | 'admin';
type Page = 'home' | 'shop' | 'order' | 'cart' | 'profile';
type AdminTab = 'orders' | 'products' | 'clients' | 'gallery' | 'settings';
export type Currency = 'LKR' | 'USD';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('client');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currency, setCurrency] = useState<Currency>('LKR');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [upsellOrder, setUpsellOrder] = useState<Order | null>(null);
  
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem('divine_aura_users');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to parse users", e);
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('divine_aura_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [settings, setSettings] = useState<SanctumSettings>(() => {
    const defaultSettings: SanctumSettings = {
      googleClientId: '',
      googleClientSecret: '',
      enableGoogleLogin: true,
      smtpHost: 'smtp.gmail.com',
      smtpUser: '',
      verificationEmailSubject: 'Verify Your Divine Aura Sanctuary Account',
      bankName: 'Temple Bank of Arcana',
      accountNumber: '888-000-111-222',
      accountHolder: 'A M Weerasinghe',
      paypalEmail: 'melakatarot@gmail.com',
      price1Day: DEFAULT_RATES.speed1Day,
      price6Hour: DEFAULT_RATES.speed6Hour,
      price2Hour: DEFAULT_RATES.speed2Hour,
      priceAngelGuidance: DEFAULT_RATES.angelGuidance,
      logoUrl: 'https://i.postimg.cc/mD8P8p8b/logo.png',
      seoTitle: 'Divine Aura | Premium Tarot Interpretations',
      seoDescription: 'Premium, accurate Tarot readings and celestial guidance for love, career, and life choices.',
      seoKeywords: 'tarot reading, yes or no tarot, psychic, future, spiritual guidance'
    };

    try {
      const saved = localStorage.getItem('divine_aura_settings');
      if (!saved) return defaultSettings;
      const parsed = JSON.parse(saved);
      return { ...defaultSettings, ...parsed };
    } catch (e) {
      console.error("Failed to parse settings", e);
      return defaultSettings;
    }
  });
  
  const [adminTab, setAdminTab] = useState<AdminTab>('orders');
  const [selectedProduct, setSelectedProduct] = useState<{product: Product, withAngelGuidance: boolean, deliverySpeed: DeliverySpeed} | null>(null);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('divine_aura_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch (e) {
      return INITIAL_PRODUCTS;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('divine_aura_orders');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    document.title = settings.seoTitle;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', settings.seoDescription);
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('divine_aura_orders', JSON.stringify(orders));
    } catch (e) {
      console.warn("Storage quota exceeded for orders.", e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('divine_aura_products', JSON.stringify(products));
    } catch (e) {
      console.warn("Storage quota exceeded for products.", e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('divine_aura_users', JSON.stringify(users));
    } catch (e) {
      console.warn("Storage quota exceeded for users.", e);
    }
  }, [users]);

  useEffect(() => {
    try {
      localStorage.setItem('divine_aura_settings', JSON.stringify(settings));
    } catch (e) {
      console.warn("Storage quota exceeded for settings.", e);
      // If we can't save the full settings (e.g. big logo), we might need to notify or trim
    }
  }, [settings]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('divine_aura_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('divine_aura_current_user');
    }
  }, [currentUser]);

  const CONVERSION_RATE = 300;

  const toggleCurrency = () => {
    setCurrency(prev => (prev === 'LKR' ? 'USD' : 'LKR'));
  };

  const formatPrice = (lkrAmount: number) => {
    if (currency === 'LKR') {
      return `Rs. ${lkrAmount.toLocaleString()}`;
    } else {
      const usd = Math.ceil((lkrAmount / CONVERSION_RATE));
      return `$${usd}`;
    }
  };

  const handleOrderSubmit = (newOrder: Order) => {
    setOrders(prev => [...prev, newOrder]);
    if (newOrder.deliverySpeed !== '2hour') {
      setUpsellOrder(newOrder);
    } else {
      setShowSuccessModal(true);
    }
  };

  const handleUpgradeOrder = (orderId: string, newSpeed: DeliverySpeed, additionalCost: number) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { 
          ...o, 
          deliverySpeed: newSpeed, 
          price: o.price + additionalCost 
        };
      }
      return o;
    }));
    setUpsellOrder(null);
    setShowSuccessModal(true);
  };

  const handleUpdateOrder = (updatedOrder: Order) => {
    setOrders(prev => prev.map(o => o.id === updatedOrder.id ? updatedOrder : o));
  };

  const handleBookNow = (product: Product, withAngelGuidance: boolean, deliverySpeed: DeliverySpeed) => {
    setSelectedProduct({ product, withAngelGuidance, deliverySpeed });
    setCurrentPage('order');
    setModalProduct(null);
  };

  const addToCart = (product: Product, withAngelGuidance: boolean, deliverySpeed: DeliverySpeed) => {
    setCart(prev => {
      const existing = prev.find(item => 
        item.product.id === product.id && 
        item.withAngelGuidance === withAngelGuidance &&
        item.deliverySpeed === deliverySpeed
      );
      if (existing) {
        return prev.map(item => 
          (item.product.id === product.id && 
           item.withAngelGuidance === withAngelGuidance && 
           item.deliverySpeed === deliverySpeed) 
          ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { 
        id: `${product.id}-${withAngelGuidance}-${deliverySpeed}`, 
        product, 
        quantity: 1, 
        withAngelGuidance, 
        deliverySpeed 
      }];
    });
    setModalProduct(null);
  };

  const handleUserLogin = (user: User) => {
    setUsers(prev => {
      const exists = prev.find(u => u.email === user.email);
      if (exists) return prev;
      return [...prev, user];
    });
    setCurrentUser(user);
    setIsAuthOpen(false);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    if (currentUser?.id === updatedUser.id) {
      setCurrentUser(updatedUser);
    }
  };

  if (viewMode === 'admin') {
    if (!isAdminAuthenticated) {
      return (
        <div className="min-h-screen bg-[#060608] flex flex-col items-center justify-center">
          <button 
            onClick={() => setViewMode('client')}
            className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-[#D4AF37] transition-all text-sm font-bold tracking-widest"
          >
            <ArrowRight size={18} className="rotate-180" /> RETURN TO SANCTUARY
          </button>
          <AdminLogin onLogin={() => setIsAdminAuthenticated(true)} />
        </div>
      );
    }

    return (
      <div className="min-h-screen flex bg-[#060608] text-white">
        <aside className="w-80 border-r border-[#D4AF37]/10 bg-[#0B0B0E] fixed h-full z-50 flex flex-col shadow-2xl">
          <div className="p-10 border-b border-[#D4AF37]/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl border border-[#D4AF37]/30 overflow-hidden">
                <img src={settings.logoUrl} alt="Divine Aura Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <span className="text-xl font-serif gold-text tracking-widest font-black block">ORACLE</span>
                <span className="text-[10px] text-gray-600 uppercase tracking-[0.4em] font-bold">Admin Panel</span>
              </div>
            </div>
          </div>
          <nav className="flex-1 p-8 space-y-3 overflow-y-auto custom-scrollbar">
            <button onClick={() => setAdminTab('orders')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-xs tracking-widest transition-all ${adminTab === 'orders' ? 'bg-[#D4AF37] text-[#060608]' : 'text-gray-500 hover:text-[#D4AF37]'}`}>
              <LayoutDashboard size={18} /> ORDERS
            </button>
            <button onClick={() => setAdminTab('products')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-xs tracking-widest transition-all ${adminTab === 'products' ? 'bg-[#D4AF37] text-[#060608]' : 'text-gray-500 hover:text-[#D4AF37]'}`}>
              <Package size={18} /> OFFERINGS
            </button>
            <button onClick={() => setAdminTab('clients')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-xs tracking-widest transition-all ${adminTab === 'clients' ? 'bg-[#D4AF37] text-[#060608]' : 'text-gray-500 hover:text-[#D4AF37]'}`}>
              <Users size={18} /> SOUL REGISTRY
            </button>
            <button onClick={() => setAdminTab('gallery')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-xs tracking-widest transition-all ${adminTab === 'gallery' ? 'bg-[#D4AF37] text-[#060608]' : 'text-gray-500 hover:text-[#D4AF37]'}`}>
              <ImageIcon size={18} /> GALLERY
            </button>
            <button onClick={() => setAdminTab('settings')} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-xs tracking-widest transition-all ${adminTab === 'settings' ? 'bg-[#D4AF37] text-[#060608]' : 'text-gray-500 hover:text-[#D4AF37]'}`}>
              <Settings size={18} /> SANCTUM CONFIG
            </button>
            <div className="pt-12">
              <button onClick={() => setViewMode('client')} className="w-full flex items-center gap-4 px-6 py-5 rounded-2xl hover:bg-white/5 text-gray-500 font-bold text-xs tracking-widest">
                <Home size={18} /> PUBLIC SITE
              </button>
              <button onClick={() => setIsAdminAuthenticated(false)} className="w-full flex items-center gap-4 px-6 py-5 rounded-2xl hover:bg-red-900/10 text-red-500 font-bold text-xs tracking-widest">
                <LogOut size={18} /> SIGN OUT
              </button>
            </div>
          </nav>
        </aside>
        <main className="ml-80 flex-1 relative min-h-screen">
          <AdminPanel 
            orders={orders} 
            setOrders={setOrders} 
            products={products}
            setProducts={setProducts}
            users={users}
            setUsers={setUsers}
            settings={settings}
            setSettings={setSettings}
            onLogout={() => setIsAdminAuthenticated(false)} 
            activeTab={adminTab}
            setActiveTab={setAdminTab}
            onUpdateUser={handleUpdateUser}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative z-10 mystic-gradient text-white">
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-black/40 backdrop-blur-xl border-b border-[#D4AF37]/10 px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setCurrentPage('home')}>
             <div className="w-10 h-10 rounded-full border border-[#D4AF37]/30 overflow-hidden shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                <img src={settings.logoUrl} alt="Divine Aura Logo" className="w-full h-full object-cover" />
             </div>
             <span className="text-xl font-serif gold-text tracking-widest font-black uppercase">Divine Aura</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-12 text-[10px] font-black tracking-[0.3em] uppercase">
            <button onClick={() => setCurrentPage('home')} className={`hover:text-[#D4AF37] transition-colors ${currentPage === 'home' ? 'text-[#D4AF37]' : 'text-gray-400'}`}>Readings</button>
            <button onClick={() => setCurrentPage('shop')} className={`hover:text-[#D4AF37] transition-colors ${currentPage === 'shop' ? 'text-[#D4AF37]' : 'text-gray-400'}`}>Offerings</button>
            {currentUser && <button onClick={() => setCurrentPage('profile')} className={`hover:text-[#D4AF37] transition-colors ${currentPage === 'profile' ? 'text-[#D4AF37]' : 'text-gray-400'}`}>Sanctuary</button>}
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <a href="https://wa.me/94762622448" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#D4AF37]/20 text-[9px] font-black tracking-widest hover:bg-[#D4AF37]/10 transition-all text-[#D4AF37]">
              <MessageCircle size={14} /> 
              <span className="hidden sm:inline">+94 76 262 2448</span>
            </a>
            <button onClick={toggleCurrency} className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 text-[9px] font-black tracking-widest hover:border-[#D4AF37] transition-all">
              <Globe size={14} className="gold-text" /> {currency}
            </button>
            <button onClick={() => setCurrentPage('cart')} className="relative p-2 text-gray-400 hover:text-[#D4AF37] transition-all">
              <ShoppingBag size={24} />
              {cart.length > 0 && <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#060608] w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-black animate-pulse">{cart.length}</span>}
            </button>
            {currentUser ? (
               <button onClick={() => setCurrentPage('profile')} className="w-10 h-10 rounded-full border border-[#D4AF37]/30 overflow-hidden hover:scale-110 transition-all">
                  <img src={currentUser.profileImageUrl || 'https://via.placeholder.com/40'} className="w-full h-full object-cover" alt="Profile" />
               </button>
            ) : (
               <button onClick={() => setIsAuthOpen(true)} className="flex items-center gap-2 bg-[#D4AF37] text-black px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest hover:scale-105 transition-all">
                <Lock size={14} /> ENTER
              </button>
            )}
            <button onClick={() => setViewMode('admin')} className="text-gray-800 hover:text-gray-600 p-2"><Settings size={18} /></button>
          </div>
        </div>
      </nav>

      <main className="pt-24">
        {currentPage === 'home' && <Hero onExplore={() => setCurrentPage('shop')} />}
        {currentPage === 'shop' && <ReadingShop products={products} onBook={(p) => handleBookNow(p, false, 'standard')} onAddToCart={(p) => addToCart(p, false, 'standard')} formatPrice={formatPrice} onViewDetails={(p) => setModalProduct(p)} />}
        {currentPage === 'order' && selectedProduct && <OrderForm product={selectedProduct.product} withAngelGuidance={selectedProduct.withAngelGuidance} deliverySpeed={selectedProduct.deliverySpeed} currentUser={currentUser} currency={currency} settings={settings} onSubmit={handleOrderSubmit} formatPrice={formatPrice} />}
        {currentPage === 'cart' && <Cart items={cart} settings={settings} onRemove={(id) => setCart(prev => prev.filter(i => i.id !== id))} onCheckout={() => { if (cart.length > 0) handleBookNow(cart[0].product, cart[0].withAngelGuidance, cart[0].deliverySpeed); }} formatPrice={formatPrice} />}
        {currentPage === 'profile' && currentUser && <Profile user={currentUser} orders={orders} formatPrice={formatPrice} onUpdateUser={handleUpdateUser} onLogout={() => { setCurrentUser(null); setCurrentPage('home'); }} settings={settings} onUpdateOrder={handleUpdateOrder} />}
      </main>
      
      {showSuccessModal && (
        <div className="fixed inset-0 z-[250] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#111115] border border-[#D4AF37]/30 rounded-[48px] p-12 text-center shadow-[0_0_100px_rgba(212,175,55,0.15)] reveal-up">
            <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-500/30 overflow-hidden p-4">
              <img src={settings.logoUrl} alt="Divine Aura Success" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-4xl font-serif mb-4">Reading Recorded</h3>
            <p className="text-gray-400 font-light italic mb-6">Your Tarot reading request has been placed in the Divine Registry. Please complete the exchange by uploading your payment slip in your sanctuary portal to begin the interpretation.</p>
            <div className="flex flex-col gap-4">
               <button onClick={() => { setShowSuccessModal(false); setCurrentPage('profile'); }} className="w-full bg-[#D4AF37] text-black py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:scale-105 transition-all flex items-center justify-center gap-3">UPLOAD PAYMENT SLIP <ArrowRight size={16} /></button>
               <button onClick={() => setShowSuccessModal(false)} className="w-full bg-white/5 text-gray-500 py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:text-white transition-all">CLOSE</button>
            </div>
          </div>
        </div>
      )}

      {upsellOrder && (
        <FastDeliveryUpsell 
          order={upsellOrder} 
          settings={settings} 
          formatPrice={formatPrice}
          onUpgrade={handleUpgradeOrder}
          onClose={() => { setUpsellOrder(null); setShowSuccessModal(true); }}
        />
      )}

      {modalProduct && <ProductDetailsModal product={modalProduct} settings={settings} onClose={() => setModalProduct(null)} onAddToCart={addToCart} onBookNow={handleBookNow} formatPrice={formatPrice} />}
      {isAuthOpen && <Auth users={users} settings={settings} onLogin={handleUserLogin} onClose={() => setIsAuthOpen(false)} />}

      <footer className="py-20 border-t border-white/5 mt-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-16 relative z-10">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 rounded-full border border-[#D4AF37]/30 overflow-hidden p-1 shadow-lg bg-black/20">
                  <img src={settings.logoUrl} alt="Divine Aura Logo" className="w-full h-full object-cover" />
               </div>
               <span className="text-2xl font-serif gold-text tracking-widest font-black uppercase">Divine Aura</span>
            </div>
            <p className="text-gray-500 max-w-sm italic font-light leading-relaxed">Deciphering the celestial currents since the dawn of the digital age. Your sanctuary for professional Tarot Readings and accurate guidance.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;

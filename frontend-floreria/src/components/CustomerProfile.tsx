import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, 
  MapPin, 
  User, 
  Settings, 
  LogOut, 
  Clock, 
  CheckCircle, 
  ChevronRight,
  ShieldCheck,
  CreditCard
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { formatCLP, formatDate } from '../lib/format';

interface CustomerProfileProps {
  onLogout: () => void;
  customerEmail?: string;
}

type Tab = 'orders' | 'addresses' | 'profile' | 'settings';

export default function CustomerProfile({ onLogout, customerEmail = 'usuario@ejemplo.com' }: CustomerProfileProps) {
  const [activeTab, setActiveTab] = useState<Tab>('orders');
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      setLoading(true);
      // In a real app, we'd filter by authenticated user id
      // For now, we'll fetch recent orders to show the UI
      const { data } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);
      
      setOrders(data || []);
      setLoading(false);
    }
    fetchOrders();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'entregado': return 'text-emerald-600 bg-emerald-50';
      case 'pendiente': return 'text-amber-600 bg-amber-50';
      case 'cancelado': return 'text-rose-600 bg-rose-50';
      default: return 'text-neutral-600 bg-neutral-50';
    }
  };

  const menuItems = [
    { id: 'orders', label: 'Mis Pedidos', icon: Package },
    { id: 'addresses', label: 'Direcciones', icon: MapPin },
    { id: 'profile', label: 'Mi Perfil', icon: User },
    { id: 'settings', label: 'Seguridad', icon: ShieldCheck },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="max-w-6xl mx-auto px-6 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-8">
          <div className="flex items-center gap-4 px-2">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <User size={24} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-wider truncate max-w-[150px]">
                {customerEmail.split('@')[0]}
              </h2>
              <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Miembro desde 2024</p>
            </div>
          </div>

          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-bold uppercase tracking-wider ${
                  activeTab === item.id 
                  ? 'bg-primary text-on-primary shadow-lg shadow-primary/20' 
                  : 'text-neutral-500 hover:bg-neutral-100'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-rose-500 hover:bg-rose-50 transition-all text-sm font-bold uppercase tracking-wider mt-12"
            >
              <LogOut size={18} />
              Cerrar Sesión
            </button>
          </nav>
        </aside>

        {/* Content */}
        <main className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {activeTab === 'orders' && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex justify-between items-end">
                  <div>
                    <h1 className="text-4xl font-serif text-primary">Mis Pedidos</h1>
                    <p className="text-sm text-neutral-500 font-sans mt-2">Gestiona tus compras y sigue tus envíos.</p>
                  </div>
                  <div className="text-right hidden sm:block">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Total Compras</span>
                    <span className="text-2xl font-serif text-primary">{orders.length}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {loading ? (
                    <div className="py-20 flex flex-col items-center justify-center gap-4">
                      <Clock className="animate-spin text-neutral-300" size={32} />
                      <p className="text-[10px] uppercase font-bold tracking-widest text-neutral-300">Cargando historial...</p>
                    </div>
                  ) : orders.length > 0 ? (
                    orders.map((order) => (
                      <div key={order.id} className="group bg-white border border-neutral-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-neutral-100 transition-all cursor-pointer">
                        <div className="flex flex-wrap justify-between items-start gap-4">
                          <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-xl bg-neutral-50 flex items-center justify-center text-neutral-400">
                              <Package size={24} />
                            </div>
                            <div>
                              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Pedido #{order.id.slice(0, 8)}</p>
                              <h3 className="text-lg font-serif text-neutral-900 mt-1 capitalize">
                                {formatDate(order.created_at)}
                              </h3>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-right">
                              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Total</p>
                              <p className="text-lg font-sans font-bold text-neutral-900">{formatCLP(order.total_amount || 0)}</p>
                            </div>
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${getStatusColor(order.status || 'Pendiente')}`}>
                              {order.status || 'Pendiente'}
                            </span>
                            <ChevronRight size={18} className="text-neutral-300 group-hover:text-primary transition-colors" />
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-24 text-center space-y-4 bg-neutral-50 rounded-2xl border-2 border-dashed border-neutral-100">
                      <p className="text-lg font-serif italic text-neutral-400">Aún no has plantado ninguna semilla...</p>
                      <button className="text-xs font-bold uppercase tracking-widest text-primary hover:opacity-70 transition-opacity">
                        Ir a la colección
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeTab === 'addresses' && (
              <motion.div
                key="addresses"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h1 className="text-4xl font-serif text-primary">Direcciones</h1>
                  <p className="text-sm text-neutral-500 font-sans mt-2">Guarda tus lugares de entrega frecuentes.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border-2 border-dashed border-neutral-100 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4 hover:bg-neutral-50 transition-colors cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                      <MapPin size={24} />
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-primary">Añadir nueva dirección</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div>
                  <h1 className="text-4xl font-serif text-primary">Seguridad</h1>
                  <p className="text-sm text-neutral-500 font-sans mt-2">Tus datos y transacciones están protegidos.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-8 bg-emerald-50 rounded-2xl border border-emerald-100 flex gap-6">
                    <div className="text-emerald-600 flex-shrink-0">
                      <ShieldCheck size={32} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-emerald-900 uppercase tracking-widest mb-2">Cuenta Protegida</h3>
                      <p className="text-xs text-emerald-700/70 leading-relaxed font-sans">Utilizamos encriptación de grado bancario para asegurar que tu información personal nunca sea compartida.</p>
                    </div>
                  </div>
                  <div className="p-8 bg-blue-50 rounded-2xl border border-blue-100 flex gap-6">
                    <div className="text-blue-600 flex-shrink-0">
                      <CreditCard size={32} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-blue-900 uppercase tracking-widest mb-2">Pagos Seguros</h3>
                      <p className="text-xs text-blue-700/70 leading-relaxed font-sans">No almacenamos los datos de tus tarjetas. Todas las transacciones se procesan de forma externa y segura.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </motion.div>
  );
}

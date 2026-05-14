import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { ChevronLeft, ChevronRight, Eye, Users, X, ShoppingBag, DollarSign, Calendar, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Customer {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  created_at: string;
  total_orders?: number;
  total_spent?: number;
}

export default function CustomerTable({ refreshTrigger = 0 }: { refreshTrigger?: number }) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [customerOrders, setCustomerOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const { data } = await supabase
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      setCustomers(data || []);
      setLoading(false);
    }
    load();

    // Subscribe to real-time changes
    const channel = supabase
      .channel('customers_realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'customers' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setCustomers((prev) => [payload.new as Customer, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setCustomers((prev) => prev.map(c => c.id === payload.new.id ? payload.new as Customer : c));
          } else if (payload.eventType === 'DELETE') {
            setCustomers((prev) => prev.filter(c => c.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [refreshTrigger]);

  const getInitials = (first: string, last: string) =>
    `${first?.[0] ?? ''}${last?.[0] ?? ''}`.toUpperCase();

  const handleViewCustomer = async (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsDrawerOpen(true);
    setLoadingOrders(true);
    
    const { data } = await supabase
      .from('orders')
      .select('*')
      .eq('customer_id', customer.id)
      .order('created_at', { ascending: false });
    
    setCustomerOrders(data || []);
    setLoadingOrders(false);
  };

  const totalSpent = customerOrders.reduce((sum, order) => sum + (order.total_amount || 0), 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-on-surface-variant">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (customers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-on-surface-variant bg-surface-container-low/30 rounded-xl border border-outline-variant/20">
        <Users size={40} className="opacity-30" />
        <p className="text-sm font-bold uppercase tracking-widest opacity-50">No hay clientes aún</p>
        <p className="text-xs text-center opacity-40 max-w-xs">Los clientes aparecerán aquí una vez que completen su primera compra.</p>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-xl overflow-hidden shadow-[0px_10px_40px_rgba(29,29,29,0.04)] animate-fade-in">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-outline-variant/30 bg-surface-container-low/50">
            <th className="px-6 py-6 text-left text-[10px] font-bold text-outline tracking-wider uppercase">Cliente</th>
            <th className="px-6 py-6 text-left text-[10px] font-bold text-outline tracking-wider uppercase">Correo Electrónico</th>
            <th className="px-6 py-6 text-left text-[10px] font-bold text-outline tracking-wider uppercase">Teléfono</th>
            <th className="px-6 py-6 text-left text-[10px] font-bold text-outline tracking-wider uppercase">Registrado</th>
            <th className="px-6 py-6 text-right"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/20">
          {customers.map((customer) => (
            <tr key={customer.id} className="hover:bg-surface-container-low/30 transition-colors group">
              <td className="px-6 py-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold flex-shrink-0">
                    {getInitials(customer.first_name, customer.last_name)}
                  </div>
                  <p className="text-sm font-semibold text-primary">
                    {customer.first_name} {customer.last_name}
                  </p>
                </div>
              </td>
              <td className="px-6 py-5 text-sm text-on-surface-variant">{customer.email}</td>
              <td className="px-6 py-5 text-sm text-on-surface-variant">{customer.phone || '—'}</td>
              <td className="px-6 py-5 text-xs text-on-surface-variant">
                {new Date(customer.created_at).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
              </td>
              <td className="px-6 py-5 text-right">
                <button 
                  onClick={() => handleViewCustomer(customer)}
                  className="text-outline hover:text-primary transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
                >
                  <Eye size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="px-6 py-5 bg-surface-container-low/30 border-t border-outline-variant/30">
        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
          Mostrando {customers.length} cliente{customers.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Customer Detail Drawer */}
      <AnimatePresence>
        {isDrawerOpen && selectedCustomer && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[100]"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#F8FAFC] shadow-2xl z-[101] overflow-hidden flex flex-col rounded-l-[32px]"
            >
              {/* Header */}
              <div className="bg-white px-8 pt-8 pb-0 border-b border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <div className="w-full text-center">
                    <h3 className="text-sm font-bold text-slate-600 uppercase tracking-tight">Perfil del Cliente</h3>
                  </div>
                  <button 
                    onClick={() => setIsDrawerOpen(false)}
                    className="absolute right-6 top-6 p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer text-slate-400"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex items-start gap-4 mb-8">
                  <div className="w-16 h-16 rounded-full bg-slate-100 border-4 border-white shadow-sm flex items-center justify-center text-slate-600 text-xl font-bold overflow-hidden">
                    {getInitials(selectedCustomer.first_name, selectedCustomer.last_name)}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 leading-tight">
                          {selectedCustomer.first_name} {selectedCustomer.last_name}
                        </h4>
                        <p className="text-[11px] text-slate-400 font-medium mt-0.5 uppercase tracking-wider">ID: {selectedCustomer.id.slice(0, 8)}</p>
                      </div>
                      <div className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-2 border border-blue-100">
                        Cliente Activo
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <span className="px-3 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-full border border-slate-100">
                        • {customerOrders.length} Compras
                      </span>
                      <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full border border-blue-100">
                        Regular
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-8 border-b border-transparent">
                  {['Descripción General', 'Pedidos', 'Notas', 'Chat'].map((tab, idx) => (
                    <button 
                      key={tab}
                      className={`pb-4 text-sm font-bold transition-all relative ${
                        idx === 0 ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      {tab}
                      {idx === 0 && (
                        <motion.div 
                          layoutId="activeTab"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {/* Summary Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-2">Total Gastado</p>
                    <p className="text-xl font-bold text-slate-900">
                      {totalSpent.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })}
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-2">Última Compra</p>
                    <p className="text-xl font-bold text-slate-900">
                      {customerOrders.length > 0 
                        ? new Date(customerOrders[0].created_at).toLocaleDateString('es-ES', { month: 'short', year: 'numeric' })
                        : '—'}
                    </p>
                  </div>
                </div>

                {/* Recent Order Detail */}
                <div>
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-4">Detalles del Último Pedido</h5>
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                          <ShoppingBag size={18} />
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Pedido</p>
                          <p className="text-xs font-bold text-slate-900">#{customerOrders[0]?.order_number || '—'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-500">
                          <TrendingUp size={18} />
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Estado</p>
                          <p className="text-xs font-bold text-slate-900 capitalize">{customerOrders[0]?.status || '—'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                          <Users size={18} />
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Artículos</p>
                          <p className="text-xs font-bold text-slate-900">1 Item</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-500">
                          <Calendar size={18} />
                        </div>
                        <div>
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Fecha</p>
                          <p className="text-xs font-bold text-slate-900">
                            {customerOrders[0] 
                              ? new Date(customerOrders[0].created_at).toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' })
                              : '—'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-4">Información de Contacto</h5>
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                        <Users size={16} />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{selectedCustomer.first_name} {selectedCustomer.last_name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                        <X size={16} />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{selectedCustomer.email}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                        <TrendingUp size={16} />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{selectedCustomer.phone || 'Sin teléfono'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 pb-8 flex items-center gap-2 text-blue-600 font-bold text-xs cursor-pointer hover:underline">
                  <TrendingUp size={14} />
                  Ver Historial Completo (ADN)
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

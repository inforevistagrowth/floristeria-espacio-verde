import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Order, OrderStatus } from '../types';
import { Search, ChevronLeft, ChevronRight, MoreVertical, ShoppingBag } from 'lucide-react';

interface DbOrder {
  id: string;
  order_number: string;
  status: string;
  total_amount: number;
  created_at: string;
  customers?: {
    first_name: string;
    last_name: string;
  };
}

export default function OrderTable() {
  const [orders, setOrders] = useState<DbOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const { data } = await supabase
        .from('orders')
        .select('id, order_number, status, total_amount, created_at, customers(first_name, last_name)')
        .order('created_at', { ascending: false })
        .limit(20);
      setOrders((data as any[]) || []);
      setLoading(false);
    }
    load();
  }, []);

  const getStatusStyles = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'pending':
      case 'pendiente':
        return 'bg-secondary-container text-on-secondary-container';
      case 'shipped':
      case 'enviado':
        return 'bg-surface-container-highest text-on-surface-variant';
      case 'delivered':
      case 'entregado':
        return 'bg-sage-green/30 text-emerald-800';
      case 'cancelled':
      case 'cancelado':
        return 'bg-error/10 text-error';
      default:
        return 'bg-surface-container text-on-surface-variant';
    }
  };

  const statusLabel = (status: string) => {
    const map: Record<string, string> = {
      pending: 'Pendiente', pendiente: 'Pendiente',
      shipped: 'Enviado', enviado: 'Enviado',
      delivered: 'Entregado', entregado: 'Entregado',
      cancelled: 'Cancelado', cancelado: 'Cancelado',
    };
    return map[status?.toLowerCase()] || status;
  };

  const elapsed = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    const hrs = Math.floor(mins / 60);
    const days = Math.floor(hrs / 24);
    if (days > 0) return `hace ${days} día${days > 1 ? 's' : ''}`;
    if (hrs > 0) return `hace ${hrs} hr${hrs > 1 ? 's' : ''}`;
    return `hace ${mins} min`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-on-surface-variant bg-surface-container-lowest rounded-2xl border border-outline-variant/10 mt-12">
        <ShoppingBag size={40} className="opacity-30" />
        <p className="text-sm font-bold uppercase tracking-widest opacity-50">No hay pedidos aún</p>
        <p className="text-xs opacity-40 max-w-xs text-center">Los pedidos de tus clientes aparecerán aquí automáticamente.</p>
      </div>
    );
  }

  return (
    <section className="bg-surface-container-lowest rounded-2xl ambient-card overflow-hidden animate-fade-in mt-12">
      <div className="px-8 py-6 border-b border-outline-variant/10 flex justify-between items-center">
        <h3 className="text-2xl font-serif text-primary">Transacciones Recientes</h3>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            type="text"
            placeholder="Buscar pedidos..."
            className="bg-transparent border-b border-outline-variant focus:border-primary outline-none pl-10 pr-4 py-2 text-sm font-sans transition-all w-64"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-surface-container-low/30">
              <th className="px-8 py-4 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">ID Pedido</th>
              <th className="px-8 py-4 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">Cliente</th>
              <th className="px-8 py-4 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">Total</th>
              <th className="px-8 py-4 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">Estado</th>
              <th className="px-8 py-4 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest text-right">Tiempo</th>
              <th className="px-8 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/10">
            {orders.map((order) => {
              const cust = order.customers as any;
              const name = cust ? `${cust.first_name} ${cust.last_name}` : 'Cliente';
              const initials = name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
              return (
                <tr key={order.id} className="hover:bg-surface-container-low/20 transition-colors group">
                  <td className="px-8 py-5 text-sm font-semibold text-primary">#{order.order_number}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {initials}
                      </div>
                      <span className="text-sm text-on-surface">{name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm font-bold text-primary">
                    {order.total_amount?.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-tighter ${getStatusStyles(order.status)}`}>
                      {statusLabel(order.status)}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right text-sm text-on-surface-variant">{elapsed(order.created_at)}</td>
                  <td className="px-8 py-5 text-right">
                    <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="px-8 py-4 bg-surface-container-low/10 flex justify-between items-center border-t border-outline-variant/5">
        <p className="text-xs text-on-surface-variant font-medium">Mostrando {orders.length} pedido{orders.length !== 1 ? 's' : ''}</p>
      </div>
    </section>
  );
}

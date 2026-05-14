import { Order, OrderStatus } from '../types';
import { Search, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';

interface OrderTableProps {
  orders: Order[];
}

export default function OrderTable({ orders }: OrderTableProps) {
  const getStatusStyles = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDIENTE:
        return 'bg-secondary-container text-on-secondary-container';
      case OrderStatus.ENVIADO:
        return 'bg-surface-container-highest text-on-surface-variant';
      case OrderStatus.ENTREGADO:
        return 'bg-sage-green/30 text-emerald-800';
      default:
        return '';
    }
  };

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
              <th className="px-8 py-4 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">Estado</th>
              <th className="px-8 py-4 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest text-right">Tiempo</th>
              <th className="px-8 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/10">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-surface-container-low/20 transition-colors group">
                <td className="px-8 py-6 text-sm font-semibold text-primary">{order.id}</td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${order.avatarColor || 'bg-surface-container-high text-on-surface-variant'}`}>
                      {order.customerInitials}
                    </div>
                    <span className="text-sm text-on-surface">{order.customerName}</span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <span className={`px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-tighter ${getStatusStyles(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-8 py-6 text-right text-sm text-on-surface-variant">{order.elapsedTime}</td>
                <td className="px-8 py-6 text-right">
                  <button className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-8 py-4 bg-surface-container-low/10 flex justify-between items-center border-t border-outline-variant/5">
        <p className="text-xs text-on-surface-variant font-medium">Mostrando 4 de 124 transacciones</p>
        <div className="flex gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded-full border border-outline-variant text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all">
            <ChevronLeft size={18} />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-full border border-outline-variant text-on-surface-variant hover:bg-surface-container hover:text-primary transition-all">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

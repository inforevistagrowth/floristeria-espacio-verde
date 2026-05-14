import { Search, ChevronLeft, ChevronRight, MoreVertical, UserPlus } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  orders: number;
  totalSpent: string;
  segment: string;
  image: string;
}

const SAMPLE_CUSTOMERS: Customer[] = [
  { 
    id: '#MN-9021', 
    name: 'Isabella Rivera', 
    email: 'i.rivera@minimal.art', 
    orders: 24, 
    totalSpent: '1.420,50 €', 
    segment: 'VIP',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
  },
  { 
    id: '#MN-8842', 
    name: 'Mateo Fernández', 
    email: 'm.fernandez@botanical.io', 
    orders: 1, 
    totalSpent: '155,00 €', 
    segment: 'Nuevo',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
  },
  { 
    id: '#MN-7231', 
    name: 'Clara Montes', 
    email: 'clara@estudio.design', 
    orders: 12, 
    totalSpent: '845,20 €', 
    segment: 'Recurrente',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
  },
  { 
    id: '#MN-6540', 
    name: 'Julián Rossi', 
    email: 'j.rossi@rossi.co', 
    orders: 31, 
    totalSpent: '3.102,00 €', 
    segment: 'VIP',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80'
  },
];

export default function CustomerTable() {
  return (
    <div className="bg-surface rounded-xl overflow-hidden shadow-[0px_10px_40px_rgba(29,29,29,0.04)] animate-fade-in">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-outline-variant/30 bg-surface-container-low/50">
            <th className="px-6 py-6 text-left text-[10px] font-bold text-outline tracking-wider uppercase">Cliente</th>
            <th className="px-6 py-6 text-left text-[10px] font-bold text-outline tracking-wider uppercase">Correo Electrónico</th>
            <th className="px-6 py-6 text-center text-[10px] font-bold text-outline tracking-wider uppercase">Pedidos</th>
            <th className="px-6 py-6 text-right text-[10px] font-bold text-outline tracking-wider uppercase">Gasto Total</th>
            <th className="px-6 py-6 text-center text-[10px] font-bold text-outline tracking-wider uppercase">Segmento</th>
            <th className="px-6 py-6 text-right"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/20">
          {SAMPLE_CUSTOMERS.map((customer) => (
            <tr key={customer.id} className="hover:bg-surface-container-low/30 transition-colors group">
              <td className="px-6 py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-sage-green/20">
                    <img src={customer.image} alt={customer.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">{customer.name}</p>
                    <p className="text-[10px] text-outline uppercase tracking-wider">ID: {customer.id}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-6 text-sm text-on-surface-variant">{customer.email}</td>
              <td className="px-6 py-6 text-center text-sm text-primary font-medium">{customer.orders}</td>
              <td className="px-6 py-6 text-right text-sm font-bold text-primary">{customer.totalSpent}</td>
              <td className="px-6 py-6 text-center">
                <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                  customer.segment === 'VIP' ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface-variant'
                }`}>
                  {customer.segment}
                </span>
              </td>
              <td className="px-6 py-6 text-right">
                <button className="text-outline hover:text-primary transition-colors cursor-pointer">
                  <MoreVertical size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="px-6 py-6 bg-surface-container-low/30 border-t border-outline-variant/30 flex items-center justify-between">
        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Mostrando 4 de 2,450 clientes</p>
        <div className="flex gap-2">
          <button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-none hover:bg-surface-container transition-colors cursor-pointer text-on-surface-variant">
            <ChevronLeft size={20} />
          </button>
          <button className="w-10 h-10 flex items-center justify-center bg-primary text-on-primary font-bold text-xs cursor-pointer">1</button>
          <button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-none hover:bg-surface-container transition-colors font-bold text-xs cursor-pointer text-on-surface-variant">2</button>
          <button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-none hover:bg-surface-container transition-colors font-bold text-xs cursor-pointer text-on-surface-variant">3</button>
          <button className="w-10 h-10 flex items-center justify-center border border-outline-variant rounded-none hover:bg-surface-container transition-colors cursor-pointer text-on-surface-variant">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Package, ShoppingBag, Users, TrendingUp, ArrowRight, Loader2 } from 'lucide-react';

interface DashboardHomeProps {
  onNewCollection: () => void;
  onNewProduct: () => void;
  onEditProduct: (product: any) => void;
  onViewProducts: () => void;
}

interface KPI {
  label: string;
  value: string;
  icon: React.ReactNode;
  sub: string;
}

interface RecentProduct {
  id: string;
  name: string;
  price: number;
  categories?: { name: string };
  image_url?: string;
}

export default function DashboardHome({ onNewCollection, onNewProduct, onViewProducts }: DashboardHomeProps) {
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [recentProducts, setRecentProducts] = useState<RecentProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const [productsRes, ordersRes, customersRes, codesRes] = await Promise.all([
        supabase.from('products').select('id', { count: 'exact', head: true }),
        supabase.from('orders').select('id, total_amount, status', { count: 'exact' }),
        supabase.from('customers').select('id', { count: 'exact', head: true }),
        supabase.from('discount_codes').select('id', { count: 'exact', head: true }).eq('is_active', true),
      ]);

      const orders = ordersRes.data || [];
      const totalRevenue = orders.reduce((sum, o) => sum + (o.total_amount || 0), 0);
      const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'pendiente').length;

      setKpis([
        {
          label: 'Ingresos Totales',
          value: totalRevenue.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' }),
          icon: <TrendingUp size={20} className="text-sage-green" />,
          sub: `${orders.length} pedido${orders.length !== 1 ? 's' : ''} en total`,
        },
        {
          label: 'Pedidos Pendientes',
          value: String(pendingOrders),
          icon: <ShoppingBag size={20} className="text-primary" />,
          sub: 'Por procesar',
        },
        {
          label: 'Productos',
          value: String(productsRes.count ?? 0),
          icon: <Package size={20} className="text-primary" />,
          sub: 'En catálogo',
        },
        {
          label: 'Clientes',
          value: String(customersRes.count ?? 0),
          icon: <Users size={20} className="text-primary" />,
          sub: 'Registrados',
        },
        {
          label: 'Cupones Activos',
          value: String(codesRes.count ?? 0),
          icon: <TrendingUp size={20} className="text-primary" />,
          sub: 'En circulación',
        },
        {
          label: 'Pedidos Totales',
          value: String(ordersRes.count ?? 0),
          icon: <ShoppingBag size={20} className="text-primary" />,
          sub: 'Histórico',
        },
      ]);

      const { data: products } = await supabase
        .from('products')
        .select('id, name, price, image_url, categories(name)')
        .order('created_at', { ascending: false })
        .limit(4);
      setRecentProducts((products as any[]) || []);

      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="space-y-20 animate-fade-in">
      {/* Welcome Header */}
      <section className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Resumen del Dashboard</span>
          <h2 className="text-6xl font-serif text-primary mt-4 tracking-tight">Panel de Control</h2>
        </div>
        <div className="flex gap-4">
          <button
            onClick={onNewProduct}
            className="border border-primary text-primary px-8 py-4 text-xs font-bold uppercase tracking-widest hover:translate-y-[-2px] transition-all cursor-pointer"
          >
            Nuevo Producto
          </button>
          <button
            onClick={onNewCollection}
            className="bg-primary text-on-primary px-8 py-4 text-xs font-bold uppercase tracking-widest hover:translate-y-[-2px] transition-all shadow-xl shadow-primary/10 cursor-pointer"
          >
            Nueva Categoría
          </button>
        </div>
      </section>

      {/* KPI Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-surface-container-low p-6 h-44 rounded-xl animate-pulse" />
            ))
          : kpis.map((kpi, idx) => (
              <div
                key={idx}
                className="bg-surface-container-low p-6 flex flex-col justify-between h-44 rounded-xl border border-transparent hover:border-outline-variant/30 transition-all cursor-default"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{kpi.label}</span>
                  {kpi.icon}
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-2xl font-serif text-primary">{kpi.value}</span>
                  <span className="text-[10px] font-bold uppercase tracking-tight text-on-surface-variant opacity-60">{kpi.sub}</span>
                </div>
              </div>
            ))}
      </section>

      {/* Recent Products */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative h-[400px] bg-white border border-outline-variant/20 overflow-hidden rounded-2xl flex items-center justify-center">
          <div className="text-center space-y-4 p-12">
            <TrendingUp size={48} className="mx-auto text-outline-variant opacity-30" />
            <h3 className="text-2xl font-serif text-primary">Gráfica de Ingresos</h3>
            <p className="text-sm text-on-surface-variant opacity-60 max-w-xs mx-auto">
              Los datos de rendimiento aparecerán aquí conforme se registren ventas reales.
            </p>
          </div>
        </div>

        {/* Recent Products Feed */}
        <div className="bg-surface p-10 border border-outline-variant/20 flex flex-col h-full rounded-xl">
          <h3 className="text-2xl font-serif text-primary mb-8">Productos Recientes</h3>
          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <Loader2 className="animate-spin text-primary" size={28} />
            </div>
          ) : recentProducts.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 opacity-40">
              <Package size={32} />
              <p className="text-xs font-bold uppercase tracking-widest">Aún no hay productos</p>
            </div>
          ) : (
            <div className="space-y-5 flex-1">
              {recentProducts.map((product) => {
                const cat = product.categories as any;
                return (
                  <div key={product.id} className="flex gap-4 group items-center cursor-pointer hover:translate-x-1 transition-transform">
                    <div className="w-14 h-14 rounded-sm overflow-hidden bg-surface-container-low shrink-0 border border-outline-variant/20 flex items-center justify-center">
                      {product.image_url ? (
                        <img src={product.image_url} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <Package size={20} className="text-outline-variant opacity-40" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-2">
                        <p className="text-sm font-bold text-primary truncate">{product.name}</p>
                        <span className="text-xs font-serif text-primary whitespace-nowrap">
                          {product.price?.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-60 mt-1 block">
                        {cat?.name || 'Sin categoría'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <button
            onClick={onViewProducts}
            className="mt-8 w-full py-4 border border-primary text-xs font-bold uppercase tracking-widest hover:translate-y-[-2px] transition-all cursor-pointer hover:bg-primary hover:text-on-primary flex items-center justify-center gap-2"
          >
            Ver Todos los Productos <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-outline-variant/20 flex justify-between items-center text-on-surface-variant">
        <p className="text-[10px] font-bold uppercase tracking-widest">© 2024 Florería Los Pablos — Panel Administrativo</p>
        <div className="flex gap-10">
          <a className="text-[10px] font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#">Política de Privacidad</a>
          <a className="text-[10px] font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#">Términos de Servicio</a>
        </div>
      </footer>
    </div>
  );
}

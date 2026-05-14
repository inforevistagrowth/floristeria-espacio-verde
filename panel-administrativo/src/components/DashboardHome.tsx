import { LayoutDashboard, Bell, Settings, Search } from 'lucide-react';

interface DashboardHomeProps {
  onNewCollection: () => void;
  onNewProduct: () => void;
  onEditProduct: (product: any) => void;
  onViewProducts: () => void;
}

export default function DashboardHome({ onNewCollection, onNewProduct, onEditProduct, onViewProducts }: DashboardHomeProps) {
  const kpis = [
    { label: 'Ventas Totales', value: '€42,840', trend: '+12% vs mes ant.', trendColor: 'text-sage-green' },
    { label: 'Nuevos Pedidos', value: '184', trend: '+5.2% esta sem.', trendColor: 'text-sage-green' },
    { label: 'Tasa de Conversión', value: '3.4%', trend: 'Estable (0.0%)', trendColor: 'text-on-surface-variant' },
    { label: 'Pedidos Promedio', value: '€232.50', trend: '+8% de ticket', trendColor: 'text-sage-green' },
    { label: 'Nuevos Clientes', value: '56', trend: '+15% fidelidad', trendColor: 'text-sage-green' },
    { label: 'Tráfico Orgánico', value: '12.4k', trend: '-2% rebote', trendColor: 'text-nude-pink' },
  ];

  const recentProducts = [
    { id: 'rp-1', name: 'Aceite de Lavanda', category: 'Botica', price: '24.00€', image: 'https://images.unsplash.com/photo-1595425939223-10884d62baec?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
    { id: 'rp-2', name: 'Bruma de Rosas', category: 'Colecciones', price: '32.00€', image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
    { id: 'rp-3', name: 'Vela de Cedro', category: 'Seasonal', price: '28.50€', image: 'https://images.unsplash.com/photo-1531353155106-93d39571936c?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
    { id: 'rp-4', name: 'Tónico de Musgo', category: 'Botica', price: '45.00€', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80' },
  ];

  return (
    <div className="space-y-20 animate-fade-in">
      {/* Welcome Header */}
      <section className="flex justify-between items-end">
        <div>
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">Resumen del Dashboard</span>
          <h2 className="text-6xl font-serif text-primary mt-4 tracking-tight">Buenos días, <span className="italic">Mínima.</span></h2>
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
            Nueva Colección
          </button>
        </div>
      </section>

      {/* KPI Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-surface-container-low p-6 flex flex-col justify-between h-44 border border-transparent hover:border-outline-variant/30 transition-all cursor-default">
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{kpi.label}</span>
            <div className="flex flex-col gap-1">
              <span className="text-2xl font-serif text-primary">{kpi.value}</span>
              <span className={`${kpi.trendColor} text-[10px] font-bold uppercase tracking-tight`}>{kpi.trend}</span>
            </div>
          </div>
        ))}
      </section>

      {/* Weekly Trend & Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Elegant Area Chart Area */}
        <div className="lg:col-span-2 relative h-[520px] bg-white border border-outline-variant/20 overflow-hidden group">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <img 
              alt="Fondo botánico" 
              className="w-full h-full object-cover opacity-[0.03] grayscale" 
              src="https://images.unsplash.com/photo-1550411294-b3b135bb7173?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
            />
          </div>
          <div className="relative z-10 p-12 h-full flex flex-col">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h3 className="text-2xl font-serif text-primary">Ingresos vs Pedidos</h3>
                <p className="text-sm font-medium text-on-surface-variant opacity-60">Rendimiento comparativo de los últimos 7 días</p>
              </div>
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary"></span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Ingresos (k€)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-sage-green"></span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Pedidos (u)</span>
                </div>
              </div>
            </div>

            {/* Visual Area Chart */}
            <div className="flex-1 relative mt-4">
              {/* Grid Lines */}
              <div className="absolute inset-0 flex flex-col justify-between border-b border-outline-variant/20">
                <div className="w-full border-t border-outline-variant/10"></div>
                <div className="w-full border-t border-outline-variant/10"></div>
                <div className="w-full border-t border-outline-variant/10"></div>
                <div className="w-full border-t border-outline-variant/10"></div>
              </div>
              
              {/* Chart Paths */}
              <div className="absolute inset-0 flex">
                <div className="absolute inset-0 chart-area-path bg-gradient-to-b from-primary/10 to-transparent"></div>
                <div className="absolute inset-0 chart-line-path bg-primary opacity-30"></div>
                <div className="absolute inset-0 chart-secondary-path bg-gradient-to-b from-sage-green/20 to-transparent"></div>
              </div>

              {/* Hover Interaction Nodes */}
              <div className="absolute inset-0 flex justify-between px-2">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-full w-px bg-transparent hover:bg-outline-variant/20 group/day relative cursor-pointer">
                    <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary opacity-0 group-hover/day:opacity-100 shadow-sm transition-opacity"></div>
                    <div className="absolute top-[50%] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-sage-green opacity-0 group-hover/day:opacity-100 shadow-sm transition-opacity"></div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-between mt-8 border-t border-outline-variant/30 pt-6 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              <span>Lunes</span>
              <span>Martes</span>
              <span>Miércoles</span>
              <span>Jueves</span>
              <span>Viernes</span>
              <span>Sábado</span>
              <span>Domingo</span>
            </div>
          </div>
        </div>

        {/* Recent Products Feed */}
        <div className="bg-surface p-12 border border-outline-variant/20 flex flex-col h-full">
          <h3 className="text-2xl font-serif text-primary mb-8">Productos Recientes</h3>
          <div className="space-y-6 flex-1">
            {recentProducts.map((product) => (
              <div key={product.id} className="flex gap-4 group items-center cursor-pointer hover:translate-x-1 transition-transform">
                <div className="w-16 h-16 rounded-sm overflow-hidden bg-surface-container-low shrink-0 border border-outline-variant/20">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-bold text-primary">{product.name}</p>
                    <span className="text-xs font-serif text-primary">{product.price}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-60 mt-1 block">
                    {product.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={onViewProducts}
            className="mt-12 w-full py-4 border border-primary text-xs font-bold uppercase tracking-widest hover:translate-y-[-2px] transition-all cursor-pointer hover:bg-primary hover:text-on-primary"
          >
            Ver Todos los Productos
          </button>
        </div>
      </section>

      {/* Best Seller Editorial */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center py-20 border-t border-outline-variant/20">
        <div className="order-2 lg:order-1 space-y-8 pr-12">
          <span className="bg-surface-container-high px-4 py-1 text-[10px] font-bold uppercase tracking-[0.2em] rounded-full">Destacado del Trimestre</span>
          <h2 className="text-7xl font-serif text-primary leading-[0.9] tracking-tighter italic">El Boticario Verdante <br /><span className="not-italic">Nº 04</span></h2>
          <p className="text-lg font-sans text-on-surface-variant opacity-80 leading-relaxed max-w-md">
            Nuestra mezcla botánica de mayor rendimiento esta temporada. Un matrimonio sofisticado de musgo triturado, flor de saúco y bergamota rara.
          </p>
          <div className="flex gap-16 pt-4 border-t border-outline-variant/10 w-fit">
            <div>
              <span className="block text-4xl font-serif text-primary">1,240</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-60">Unidades Vendidas</span>
            </div>
            <div>
              <span className="block text-4xl font-serif text-primary">€18,600</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-60">Ingresos Generados</span>
            </div>
          </div>
          <div className="flex gap-6 pt-8">
            <button 
              onClick={() => onEditProduct({
                id: 'feat-1',
                name: 'El Boticario Verdante Nº 04',
                sku: 'BV-004',
                category: 'Apothecary',
                price: '84.00',
                stockLevel: 42,
                status: 'In Stock',
                image: 'https://images.unsplash.com/photo-1595425939223-10884d62baec?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
              })}
              className="bg-primary text-on-primary px-10 py-4 text-xs font-bold uppercase tracking-widest hover:translate-y-[-2px] transition-all cursor-pointer"
            >
              Editar Producto
            </button>
            <button className="border border-outline px-10 py-4 text-xs font-bold uppercase tracking-widest hover:translate-y-[-2px] transition-all cursor-pointer hover:border-primary">Ver Analítica</button>
          </div>
        </div>
        <div className="order-1 lg:order-2 relative aspect-[4/5] overflow-hidden group shadow-2xl">
          <img 
            alt="Botella de perfume más vendida" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" 
            src="https://images.unsplash.com/photo-1595425939223-10884d62baec?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
          />
          <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm p-6 w-24 h-24 flex items-center justify-center text-center">
            <span className="text-[10px] font-bold leading-tight uppercase tracking-widest">Más <br />Vendido</span>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="mt-auto py-12 border-t border-outline-variant/20 flex justify-between items-center text-on-surface-variant">
        <p className="text-[10px] font-bold uppercase tracking-widest">© 2024 Mínima Consola de Administración Botánica. Todos los derechos reservados.</p>
        <div className="flex gap-10">
          <a className="text-[10px] font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#">Política de Privacidad</a>
          <a className="text-[10px] font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#">Términos de Servicio</a>
        </div>
      </footer>
    </div>
  );
}

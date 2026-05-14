/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, UserPlus, Upload } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { RevenueCard, PendingCard } from './components/DashboardCards';
import OrderTable from './components/OrderTable';
import InventoryTable from './components/InventoryTable';
import CustomerTable from './components/CustomerTable';
import DashboardHome from './components/DashboardHome';
import Modal from './components/Modal';
import EditProductModal from './components/EditProductModal';
import PromoCodes from './components/PromoCodes';
import Categories from './components/Categories';
import { Order, OrderStatus, Product, ProductStatus } from './types';

const SAMPLE_ORDERS: Order[] = [
  { 
    id: '#MN-8842', 
    customerName: 'Evelyn Hawthorne', 
    customerInitials: 'EH', 
    status: OrderStatus.PENDIENTE, 
    elapsedTime: 'hace 14 min',
    avatarColor: 'bg-nude-pink/40 text-rose-900'
  },
  { 
    id: '#MN-8841', 
    customerName: 'Julian Lefebvre', 
    customerInitials: 'JL', 
    status: OrderStatus.ENVIADO, 
    elapsedTime: 'hace 2 hrs',
    avatarColor: 'bg-sage-green/20 text-emerald-800'
  },
  { 
    id: '#MN-8840', 
    customerName: 'Clara Montrose', 
    customerInitials: 'CM', 
    status: OrderStatus.ENTREGADO, 
    elapsedTime: 'hace 5 hrs',
    avatarColor: 'bg-surface-container-high text-on-surface-variant'
  },
  { 
    id: '#MN-8839', 
    customerName: 'Thomas Blackwell', 
    customerInitials: 'TB', 
    status: OrderStatus.PENDIENTE, 
    elapsedTime: 'Ayer',
    avatarColor: 'bg-outline-variant/20 text-on-surface-variant'
  },
];

const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Elixir Restaurador Lavandula',
    subtitle: 'Orgánico de lote pequeño',
    sku: 'LV-001',
    category: 'Botica',
    stockLevel: 142,
    stockPercentage: 85,
    price: '64,00 €',
    status: ProductStatus.IN_STOCK,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecee?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '2',
    name: 'Marco Herbarium Mezza',
    subtitle: 'Flora prensada a mano',
    sku: 'MZ-042',
    category: 'Productos',
    stockLevel: 8,
    stockPercentage: 12,
    price: '110,00 €',
    status: ProductStatus.LOW_STOCK,
    image: 'https://images.unsplash.com/photo-1501004318641-729e8e26abd0?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '3',
    name: 'Vela Aromática de Cedro Ártico',
    subtitle: 'Cera de Soja, mecha de madera',
    sku: 'AC-911',
    category: 'Botica',
    stockLevel: 0,
    stockPercentage: 0,
    price: '42,00 €',
    status: ProductStatus.OUT_OF_STOCK,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
  },
  {
    id: '4',
    name: 'Arreglo de Seda Rosa',
    subtitle: 'Serie Flores Eternas',
    sku: 'RS-332',
    category: 'Productos',
    stockLevel: 31,
    stockPercentage: 45,
    price: '185,00 €',
    status: ProductStatus.IN_STOCK,
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
  },
];

export default function App() {
  const [currentView, setCurrentView] = useState('Dashboard');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCollectionModalOpen, setIsCollectionModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  };

  const handleViewChange = (view: string) => {
    // Basic mapping for sidebar/header labels to views
    if (view === 'Inventory' || view === 'Productos') {
      setCurrentView('Inventory');
    } else if (view === 'Pedidos') {
      setCurrentView('Orders');
    } else if (view === 'Dashboard') {
      setCurrentView('Dashboard');
    } else if (view === 'Clientes' || view === 'Customers') {
      setCurrentView('Customers');
    } else if (view === 'Orders') {
      setCurrentView('Orders');
    } else if (view === 'Códigos Promo' || view === 'Marketing') {
      setCurrentView('PromoCodes');
    } else if (view === 'Categorías') {
      setCurrentView('Categories');
    } else {
      setCurrentView(view);
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <Sidebar 
        currentView={
          currentView === 'Dashboard' ? 'Dashboard' : 
          currentView === 'Orders' ? 'Pedidos' : 
          currentView === 'Inventory' ? 'Productos' : 
          currentView === 'PromoCodes' ? 'Códigos Promo' :
          currentView === 'Categories' ? 'Categorías' :
          currentView === 'Customers' ? 'Clientes' : currentView
        } 
        onViewChange={handleViewChange}
        onNewCollection={() => setIsCollectionModalOpen(true)}
      />
      
      <div className="ml-64">
        <Header 
          currentView={
            currentView === 'Orders' ? 'Pedidos' : 
            currentView === 'Inventory' ? 'Productos' : 
            currentView === 'PromoCodes' ? 'Marketing' : ''
          } 
          onViewChange={handleViewChange} 
        />
        
        <main className="max-w-[1440px] mx-auto px-16 pt-12 pb-20">
          {currentView === 'Dashboard' && (
            <DashboardHome 
              onNewCollection={() => setIsCollectionModalOpen(true)} 
              onNewProduct={() => setIsProductModalOpen(true)}
              onEditProduct={handleEditProduct}
              onViewProducts={() => handleViewChange('Productos')}
            />
          )}

          {currentView === 'PromoCodes' && <PromoCodes />}

          {currentView === 'Categories' && <Categories />}

          {currentView === 'Orders' && (
            <>
              {/* Page Header */}
              <section className="mb-20 flex justify-between items-end">
                <div className="animate-fade-in">
                  <span className="text-[10px] font-bold text-on-secondary-container uppercase tracking-[0.2em]">Resumen de Gestión</span>
                  <h2 className="text-6xl font-serif text-primary mt-4 tracking-tight translate-x-[-2px]">Registro de Pedidos</h2>
                </div>
                <div className="flex gap-4 mb-1 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                  <button className="border border-primary text-primary px-8 py-3 text-sm font-bold hover:translate-y-[-2px] hover:bg-primary hover:text-on-primary transition-all duration-300 cursor-pointer">
                    Exportar CSV
                  </button>
                </div>
              </section>

              {/* Metrics Grid */}
              <div className="grid grid-cols-12 gap-8 mb-12">
                <RevenueCard amount="14.280,00 €" ordersCount="+24" />
                <PendingCard count={18} />
              </div>

              {/* Table */}
              <OrderTable orders={SAMPLE_ORDERS} />
            </>
          )}

          {currentView === 'Inventory' && (
            <div className="animate-fade-in">
              <section className="mb-12 flex justify-between items-end">
                <div>
                  <h2 className="text-6xl font-serif text-primary mb-4">Catálogo de Productos</h2>
                  <p className="text-lg font-sans text-on-surface-variant opacity-80 max-w-xl leading-relaxed">
                    Una visión curada de nuestras colecciones de botica y botánicas. Gestione niveles de stock y entradas de productos con precisión clínica.
                  </p>
                </div>
                <div className="flex gap-4 mb-4">
                  <button className="px-8 py-3 border border-primary text-primary font-bold text-sm rounded-sm hover:translate-y-[-2px] transition-transform cursor-pointer">
                    Importar
                  </button>
                  <button 
                    onClick={() => setIsProductModalOpen(true)}
                    className="px-8 py-3 bg-primary text-on-primary font-bold text-sm rounded-sm hover:translate-y-[-2px] transition-transform cursor-pointer"
                  >
                    Nuevo Producto
                  </button>
                </div>
              </section>

              <section className="flex flex-wrap items-center gap-4 mb-8 py-6 border-y border-outline-variant/20">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Filtrar por:</span>
                  <button className="flex items-center gap-1 px-4 py-2 bg-surface-container text-on-surface-variant rounded-full text-[10px] font-bold">
                    Categoría: Todo 
                  </button>
                  <button className="flex items-center gap-1 px-4 py-2 bg-surface-container text-on-surface-variant rounded-full text-[10px] font-bold">
                    Estado de Stock
                  </button>
                </div>
                {/* Search in filters row */}
                <div className="ml-auto flex items-center gap-2 border-b border-outline-variant focus-within:border-primary transition-colors py-1">
                    <Search className="text-on-surface-variant" size={16} />
                    <input 
                        type="text" 
                        placeholder="Buscar SKU o nombre..." 
                        className="bg-transparent border-none focus:ring-0 text-xs font-medium w-64 outline-none"
                    />
                </div>
              </section>

              <InventoryTable 
                products={products} 
                onEdit={handleEditProduct}
                onDelete={(id) => setProducts(products.filter(p => p.id !== id))}
              />
            </div>
          )}

          {currentView === 'Customers' && (
            <div className="animate-fade-in">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
                <div>
                  <nav className="flex gap-2 mb-3">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Dashboard</span>
                    <span className="text-[10px] font-bold text-outline-variant uppercase tracking-widest">/</span>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Clientes</span>
                  </nav>
                  <h2 className="text-6xl font-serif text-primary tracking-tight">Gestión de Clientes</h2>
                </div>
                <button className="bg-primary text-on-primary px-12 py-3 rounded-none text-sm font-bold tracking-wider flex items-center gap-2 hover:translate-y-[-2px] transition-transform shadow-sm cursor-pointer">
                  <UserPlus size={18} />
                  AÑADIR CLIENTE
                </button>
              </div>

              {/* Filter & Search Section */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8 items-center border-b border-outline-variant/20 pb-8">
                <div className="md:col-span-7 flex flex-wrap gap-2">
                  <button className="px-6 py-2 bg-surface-container-high rounded-full text-xs font-bold text-primary cursor-pointer">Todos</button>
                  {['VIP', 'Nuevo', 'Recurrente', 'Inactivo'].map(filter => (
                    <button key={filter} className="px-6 py-2 bg-surface-container rounded-full text-xs font-bold text-on-surface-variant hover:bg-surface-container-high transition-colors cursor-pointer">
                      {filter}
                    </button>
                  ))}
                </div>
                <div className="md:col-span-5">
                  <div className="relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
                    <input 
                      className="w-full bg-transparent border-b border-outline-variant focus:border-primary transition-colors pl-12 pr-4 py-3 text-sm font-medium outline-none" 
                      placeholder="Buscar por nombre, correo o ID..." 
                      type="text"
                    />
                  </div>
                </div>
              </div>

              <CustomerTable />

              {/* Analytical Bento Grid */}
              <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-surface-container-low p-6 flex flex-col justify-between h-40 border-l-4 border-primary ambient-card">
                  <p className="text-[10px] font-bold text-outline uppercase tracking-[0.2em]">Valor de Vida (LTV)</p>
                  <div>
                    <h4 className="text-2xl font-serif text-primary">842,50 €</h4>
                    <p className="text-xs font-bold text-sage-green mt-1">+12.4% este mes</p>
                  </div>
                </div>
                <div className="bg-surface-container-low p-6 flex flex-col justify-between h-40 border-l-4 border-sage-green ambient-card">
                  <p className="text-[10px] font-bold text-outline uppercase tracking-[0.2em]">Tasa de Retención</p>
                  <div>
                    <h4 className="text-2xl font-serif text-primary">68.2%</h4>
                    <p className="text-xs font-bold text-sage-green mt-1">+2.1% este mes</p>
                  </div>
                </div>
                <div className="bg-surface-container-low p-6 flex flex-col justify-between h-40 border-l-4 border-nude-pink ambient-card">
                  <p className="text-[10px] font-bold text-outline uppercase tracking-[0.2em]">Nuevos Segmentos</p>
                  <div>
                    <h4 className="text-2xl font-serif text-primary">4 Activos</h4>
                    <p className="text-xs font-bold text-on-surface-variant mt-1">Optimización requerida</p>
                  </div>
                </div>
              </div>
            </div>
          )}


        </main>

        <Modal 
          isOpen={isProductModalOpen} 
          onClose={() => setIsProductModalOpen(false)} 
          title="Nuevo Producto"
        >
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsProductModalOpen(false); }}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Nombre del Producto</label>
              <input type="text" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none" placeholder="ej. Lavandula Restorative Elixir" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">SKU</label>
                <input type="text" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none" placeholder="ej. LV-001" required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Precio (€)</label>
                <input type="text" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none" placeholder="0.00" required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Categoría</label>
              <select className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none">
                <option>Botica</option>
                <option>Productos</option>
                <option>Sostenibilidad</option>
              </select>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Foto del Producto</label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-outline-variant/30 bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer group rounded-sm">
                  <Upload size={20} className="text-on-surface-variant group-hover:text-primary mb-2 transition-colors" />
                  <span className="text-xs font-medium text-on-surface-variant">Haga clic para subir una imagen</span>
                  <input type="file" className="hidden" accept="image/*" />
                </label>
              </div>
            </div>

            <div className="flex items-center gap-3 py-2">
              <input 
                type="checkbox" 
                id="onOffer" 
                className="w-5 h-5 accent-primary cursor-pointer rounded-sm border-outline-variant"
              />
              <label htmlFor="onOffer" className="text-xs font-bold uppercase tracking-widest text-primary cursor-pointer select-none">
                ¿Está en Oferta?
              </label>
            </div>

            <button type="submit" className="w-full bg-primary text-on-primary py-4 font-bold uppercase tracking-widest text-xs hover:translate-y-[-1px] transition-transform shadow-lg shadow-primary/10">
              Añadir al Catálogo
            </button>
          </form>
        </Modal>

        <Modal 
          isOpen={isCollectionModalOpen} 
          onClose={() => setIsCollectionModalOpen(false)} 
          title="Nueva Colección"
        >
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsCollectionModalOpen(false); }}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Nombre de la Colección</label>
              <input type="text" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none" placeholder="ej. Serie Flores Eternas" required />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Descripción</label>
              <textarea className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none h-32 resize-none" placeholder="Describe el concepto de la colección..." required></textarea>
            </div>
            <button type="submit" className="w-full bg-primary text-on-primary py-4 font-bold uppercase tracking-widest text-xs hover:translate-y-[-1px] transition-transform">
              Crear Colección
            </button>
          </form>
        </Modal>

        <EditProductModal 
          isOpen={isEditModalOpen} 
          onClose={() => setIsEditModalOpen(false)} 
          product={selectedProduct} 
        />
      </div>
    </div>
  );
}


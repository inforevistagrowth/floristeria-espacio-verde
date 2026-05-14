/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Search, UserPlus, Upload, Loader2, CheckCircle, AlertCircle, X, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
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
import { supabase } from '../lib/supabase';

const SAMPLE_ORDERS: never[] = [];

const initialProducts: Product[] = [];

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function App() {
  const [currentView, setCurrentView] = useState('Dashboard');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCollectionModalOpen, setIsCollectionModalOpen] = useState(false);
  const [isCustomerModalOpen, setIsCustomerModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [dbCategories, setDbCategories] = useState<any[]>([]);
  const [inventoryRefresh, setInventoryRefresh] = useState(0);
  const [customersRefresh, setCustomersRefresh] = useState(0);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [showCustomerPassword, setShowCustomerPassword] = useState(false);

  // Product form state
  const [productStatus, setProductStatus] = useState<FormStatus>('idle');
  const [productError, setProductError] = useState('');
  const productFormRef = useRef<HTMLFormElement>(null);

  // Collection form state
  const [collectionStatus, setCollectionStatus] = useState<FormStatus>('idle');
  const [collectionError, setCollectionError] = useState('');
  const collectionFormRef = useRef<HTMLFormElement>(null);

  // Customer form state
  const [customerStatus, setCustomerStatus] = useState<FormStatus>('idle');
  const [customerError, setCustomerError] = useState('');
  const customerFormRef = useRef<HTMLFormElement>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Fetch categories for the dropdown
  const fetchCategories = async () => {
    const { data } = await supabase.from('categories').select('id, name').order('name');
    if (data) setDbCategories(data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Refresh categories when product modal opens
  useEffect(() => {
    if (isProductModalOpen) {
      fetchCategories();
    }
  }, [isProductModalOpen]);

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  };

  const handleSubmitProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setProductStatus('loading');
    setProductError('');
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get('name') as string;
    const sku = data.get('sku') as string;
    const price = parseFloat(data.get('price') as string);
    const categoryName = data.get('category') as string;
    const description = data.get('description') as string;
    const imageUrl = data.get('image_url') as string;
    const onOffer = data.get('onOffer') === 'on';

    try {
      // Buscar o crear la categoría
      let categoryId: string | null = null;
      const { data: cats } = await supabase.from('categories').select('id').eq('name', categoryName).single();
      if (cats) {
        categoryId = cats.id;
      } else {
        const { data: newCat } = await supabase.from('categories').insert({ 
          name: categoryName,
          slug: categoryName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now()
        }).select('id').single();
        categoryId = newCat?.id ?? null;
      }

      const { error } = await supabase.from('products').insert({
        name,
        slug: name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now(),
        description,
        price,
        sku,
        category_id: categoryId,
        image_url: imageUrl || null,
        is_active: true,
        is_featured: onOffer,
        stock_quantity: 0,
      });

      if (error) throw error;

      setInventoryRefresh(prev => prev + 1);
      setProductStatus('success');
      showToast('Producto añadido con éxito');
      form.reset();
      setTimeout(() => {
        setProductStatus('idle');
        setIsProductModalOpen(false);
      }, 800);
    } catch (err: any) {
      setProductError(err.message || 'Error al guardar el producto.');
      setProductStatus('error');
    }
  };

  const handleSubmitCollection = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCollectionStatus('loading');
    setCollectionError('');
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get('name') as string;
    const description = data.get('description') as string;

    try {
      const { error } = await supabase.from('categories').insert({
        name,
        description: description || null,
        slug: name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now(),
      });
      if (error) throw error;

      showToast('Categoría creada con éxito');
      setCollectionStatus('success');
      form.reset();
      setTimeout(() => {
        setCollectionStatus('idle');
        setIsCollectionModalOpen(false);
      }, 1500);
    } catch (err: any) {
      setCollectionError(err.message || 'Error al guardar la colección.');
      setCollectionStatus('error');
    }
  };

  const handleSubmitCustomer = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCustomerStatus('loading');
    setCustomerError('');
    const form = e.currentTarget;
    const data = new FormData(form);
    const firstName = data.get('firstName') as string;
    const lastName = data.get('lastName') as string;
    const email = data.get('email') as string;
    const phone = data.get('phone') as string;
    const password = data.get('password') as string;

    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: `${firstName} ${lastName}`,
            phone: phone || null,
          }
        }
      });

      if (authError) throw authError;

      if (authData.user) {
        const { error } = await supabase.from('customers').upsert({
          id: authData.user.id,
          first_name: firstName,
          last_name: lastName,
          email,
          phone: phone || null,
        });
        if (error) throw error;
      }

      setCustomersRefresh(prev => prev + 1);
      showToast('Cliente añadido con éxito');
      setCustomerStatus('success');
      form.reset();
      setTimeout(() => {
        setCustomerStatus('idle');
        setIsCustomerModalOpen(false);
      }, 1500);
    } catch (err: any) {
      setCustomerError(err.message || 'Error al guardar el cliente.');
      setCustomerStatus('error');
    }
  };

  const handleViewChange = (view: string) => {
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

          {currentView === 'PromoCodes' && <PromoCodes showToast={showToast} />}

          {currentView === 'Categories' && <Categories showToast={showToast} />}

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
              <OrderTable />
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
                onEdit={handleEditProduct}
                onDelete={(id) => setProducts(products.filter(p => p.id !== id))}
                refreshTrigger={inventoryRefresh}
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
                <button 
                  onClick={() => setIsCustomerModalOpen(true)}
                  className="bg-primary text-on-primary px-12 py-3 rounded-md text-sm font-bold tracking-wider flex items-center gap-2 hover:translate-y-[-2px] transition-transform shadow-sm cursor-pointer"
                >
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

              <CustomerTable refreshTrigger={customersRefresh} />

              {/* Analytical Bento Grid */}
              <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-surface-container-low p-6 flex flex-col justify-between h-40 border-l-4 border-primary ambient-card rounded-xl">
                  <p className="text-[10px] font-bold text-outline uppercase tracking-[0.2em]">Valor de Vida (LTV)</p>
                  <div>
                    <h4 className="text-2xl font-serif text-primary">842,50 €</h4>
                    <p className="text-xs font-bold text-sage-green mt-1">+12.4% este mes</p>
                  </div>
                </div>
                <div className="bg-surface-container-low p-6 flex flex-col justify-between h-40 border-l-4 border-sage-green ambient-card rounded-xl">
                  <p className="text-[10px] font-bold text-outline uppercase tracking-[0.2em]">Tasa de Retención</p>
                  <div>
                    <h4 className="text-2xl font-serif text-primary">68.2%</h4>
                    <p className="text-xs font-bold text-sage-green mt-1">+2.1% este mes</p>
                  </div>
                </div>
                <div className="bg-surface-container-low p-6 flex flex-col justify-between h-40 border-l-4 border-nude-pink ambient-card rounded-xl">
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

        {/* ── Modal: Nuevo Producto ── */}
        <Modal
          isOpen={isProductModalOpen}
          onClose={() => { setIsProductModalOpen(false); setProductStatus('idle'); setProductError(''); }}
          title="Nuevo Producto"
        >
          <form ref={productFormRef} className="space-y-5" onSubmit={handleSubmitProduct}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Nombre del Producto</label>
              <input name="name" type="text" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm" placeholder="ej. Elixir de Lavanda" required />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Descripción</label>
              <textarea name="description" rows={2} className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm resize-none" placeholder="Descripción breve del producto..."/>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">SKU</label>
                <input name="sku" type="text" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm" placeholder="ej. LV-001" required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Precio (€)</label>
                <input name="price" type="number" step="0.01" min="0" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm" placeholder="0.00" required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Categoría</label>
              <select 
                name="category" 
                className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm appearance-none cursor-pointer" 
                required
              >
                <option value="" disabled selected>Selecciona una categoría</option>
                {dbCategories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">URL de Imagen</label>
              <input name="image_url" type="url" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm" placeholder="https://..." />
            </div>
            <div className="flex items-center gap-3 py-1">
              <input name="onOffer" type="checkbox" id="onOffer" className="w-4 h-4 accent-primary cursor-pointer" />
              <label htmlFor="onOffer" className="text-xs font-bold uppercase tracking-widest text-primary cursor-pointer">¿Está en Oferta?</label>
            </div>
            {productError && (
              <div className="flex items-center gap-2 text-error text-xs">
                <AlertCircle size={14} />
                <span>{productError}</span>
              </div>
            )}
            <button
              type="submit"
              disabled={productStatus === 'loading' || productStatus === 'success'}
              className="w-full bg-primary text-on-primary py-4 font-bold uppercase tracking-widest text-xs hover:translate-y-[-1px] transition-transform shadow-lg shadow-primary/10 disabled:opacity-70 flex items-center justify-center gap-2 rounded-sm"
            >
              {productStatus === 'loading' && <Loader2 size={16} className="animate-spin" />}
              {productStatus === 'success' && <CheckCircle size={16} />}
              {productStatus === 'loading' ? 'Guardando...' : productStatus === 'success' ? '¡Producto Guardado!' : 'Añadir al Catálogo'}
            </button>
          </form>
        </Modal>

        {/* ── Modal: Nueva Colección ── */}
        <Modal
          isOpen={isCollectionModalOpen}
          onClose={() => { setIsCollectionModalOpen(false); setCollectionStatus('idle'); setCollectionError(''); }}
          title="Nueva Categoría"
        >
          <form ref={collectionFormRef} className="space-y-5" onSubmit={handleSubmitCollection}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Nombre de la Categoría</label>
              <input name="name" type="text" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm" placeholder="ej. Florales Eternas" required />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Descripción</label>
              <textarea name="description" rows={3} className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none h-28 resize-none rounded-sm" placeholder="Describe el concepto de esta categoría..."/>
            </div>
            {collectionError && (
              <div className="flex items-center gap-2 text-error text-xs">
                <AlertCircle size={14} />
                <span>{collectionError}</span>
              </div>
            )}
            <button
              type="submit"
              disabled={collectionStatus === 'loading' || collectionStatus === 'success'}
              className="w-full bg-primary text-on-primary py-4 font-bold uppercase tracking-widest text-xs hover:translate-y-[-1px] transition-transform disabled:opacity-70 flex items-center justify-center gap-2 rounded-sm"
            >
              {collectionStatus === 'loading' && <Loader2 size={16} className="animate-spin" />}
              {collectionStatus === 'success' && <CheckCircle size={16} />}
              {collectionStatus === 'loading' ? 'Guardando...' : collectionStatus === 'success' ? '¡Categoría Creada!' : 'Crear Categoría'}
            </button>
          </form>
        </Modal>

        {/* ── Modal: Nuevo Cliente ── */}
        <Modal
          isOpen={isCustomerModalOpen}
          onClose={() => { setIsCustomerModalOpen(false); setCustomerStatus('idle'); setCustomerError(''); }}
          title="Nuevo Cliente"
        >
          <form ref={customerFormRef} className="space-y-5" onSubmit={handleSubmitCustomer}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Nombre</label>
                <input name="firstName" type="text" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm" placeholder="ej. Ana" required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Apellido</label>
                <input name="lastName" type="text" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm" placeholder="ej. Silva" required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Correo Electrónico</label>
              <input name="email" type="email" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm" placeholder="ana.silva@ejemplo.com" required />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Teléfono (Opcional)</label>
              <input name="phone" type="tel" className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm" placeholder="+56 9 ..." />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Contraseña Temporal</label>
              <div className="relative">
                <input 
                  name="password" 
                  type={showCustomerPassword ? "text" : "password"} 
                  className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm pr-10" 
                  placeholder="••••••••" 
                  required 
                />
                <button
                  type="button"
                  onClick={() => setShowCustomerPassword(!showCustomerPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors cursor-pointer"
                >
                  {showCustomerPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <p className="text-[10px] text-neutral-400 italic">El cliente podrá cambiarla al iniciar sesión por primera vez.</p>
            </div>
            {customerError && (
              <div className="flex items-center gap-2 text-error text-xs">
                <AlertCircle size={14} />
                <span>{customerError}</span>
              </div>
            )}
            <button
              type="submit"
              disabled={customerStatus === 'loading' || customerStatus === 'success'}
              className="w-full bg-primary text-on-primary py-4 font-bold uppercase tracking-widest text-xs hover:translate-y-[-1px] transition-transform shadow-lg shadow-primary/10 disabled:opacity-70 flex items-center justify-center gap-2 rounded-sm"
            >
              {customerStatus === 'loading' && <Loader2 size={16} className="animate-spin" />}
              {customerStatus === 'success' && <CheckCircle size={16} />}
              {customerStatus === 'loading' ? 'Guardando...' : customerStatus === 'success' ? '¡Cliente Añadido!' : 'Añadir Cliente'}
            </button>
          </form>
        </Modal>

        <EditProductModal 
          isOpen={isEditModalOpen} 
          onClose={() => setIsEditModalOpen(false)} 
          product={selectedProduct} 
        />

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, x: 100, y: 0 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className={`fixed top-8 right-8 z-[1000] flex items-center gap-4 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-md border ${
                toast.type === 'success' 
                  ? 'bg-emerald-50/90 border-emerald-100 text-emerald-900' 
                  : 'bg-rose-50/90 border-rose-100 text-rose-900'
              }`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                toast.type === 'success' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
              }`}>
                {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight">
                  {toast.type === 'success' ? 'Operación Exitosa' : 'Error'}
                </span>
                <p className="text-xs opacity-70 font-medium">{toast.message}</p>
              </div>
              <button 
                onClick={() => setToast(null)}
                className="ml-4 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <X size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}


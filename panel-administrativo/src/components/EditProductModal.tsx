import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ChevronRight, 
  Bold, 
  Italic, 
  List, 
  Link as LinkIcon, 
  Plus, 
  Image as ImageIcon,
  Minus,
  Info,
  Edit2
} from 'lucide-react';
import { Product } from '../types';

interface EditProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

export default function EditProductModal({ isOpen, onClose, product }: EditProductModalProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-0 bg-surface z-[200] overflow-y-auto"
        >
          {/* Top Header */}
          <header className="sticky top-0 z-50 h-20 bg-surface-bright/80 backdrop-blur-xl flex justify-between items-center px-16 border-b border-outline-variant/30">
            <div className="flex items-center gap-12">
              <h2 className="text-2xl font-serif text-primary">Editar Producto</h2>
              <nav className="hidden lg:flex items-center gap-6">
                <button className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-all">Analítica</button>
                <button className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-all">Pedidos</button>
                <button className="text-[10px] font-bold uppercase tracking-widest text-primary border-b border-primary pb-1">Inventario</button>
              </nav>
            </div>
            <div className="flex items-center gap-6">
              <button 
                onClick={onClose}
                className="text-on-surface-variant hover:text-primary transition-colors p-2"
              >
                <X size={24} />
              </button>
            </div>
          </header>

          <main className="max-w-[1280px] mx-auto px-16 py-12">
            <div className="flex justify-between items-end mb-20">
              <div>
                <h3 className="text-5xl font-serif text-primary mb-4">{product.name}</h3>
                <nav className="flex items-center gap-2 text-on-surface-variant">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Catálogo</span>
                  <ChevronRight size={14} className="opacity-40" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">{product.category}</span>
                </nav>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={onClose}
                  className="px-10 py-3 border border-primary text-primary text-xs font-bold uppercase tracking-widest hover:translate-y-[-2px] transition-all duration-200 cursor-pointer"
                >
                  Descartar
                </button>
                <button className="px-10 py-3 bg-primary text-on-primary text-xs font-bold uppercase tracking-widest hover:translate-y-[-2px] transition-all duration-200 cursor-pointer shadow-lg shadow-primary/10">
                  Guardar Cambios
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column: Form */}
              <div className="lg:col-span-7 space-y-8">
                <div className="bg-surface p-8 rounded-xl shadow-[0px_10px_40px_rgba(29,29,29,0.04)] border border-outline-variant/10">
                  <h4 className="text-2xl font-serif text-primary mb-8">Información General</h4>
                  <div className="space-y-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Nombre del Producto</label>
                      <input 
                        className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-lg font-sans text-on-surface transition-colors outline-none" 
                        type="text" 
                        defaultValue={product.name}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">SKU</label>
                        <input 
                          className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm font-sans text-on-surface transition-colors outline-none" 
                          type="text" 
                          defaultValue={product.sku}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Categoría</label>
                        <select className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-sm font-sans text-on-surface transition-colors outline-none cursor-pointer">
                          <option>{product.category}</option>
                          <option>Botica</option>
                          <option>Colecciones</option>
                          <option>Seasonal</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Precio (EUR)</label>
                      <input 
                        className="w-full bg-transparent border-0 border-b border-outline-variant focus:ring-0 focus:border-primary px-0 py-2 text-lg font-sans text-on-surface transition-colors outline-none" 
                        type="text" 
                        defaultValue={product.price}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Descripción</label>
                      <div className="border border-outline-variant/30 rounded-lg p-6 mt-2 bg-background">
                        <div className="flex gap-6 border-b border-outline-variant/30 pb-4 mb-4">
                          <button type="button" className="text-on-surface-variant hover:text-primary"><Bold size={16} /></button>
                          <button type="button" className="text-on-surface-variant hover:text-primary"><Italic size={16} /></button>
                          <button type="button" className="text-on-surface-variant hover:text-primary"><List size={16} /></button>
                          <button type="button" className="text-on-surface-variant hover:text-primary"><LinkIcon size={16} /></button>
                        </div>
                        <textarea 
                          className="w-full bg-transparent border-none focus:ring-0 text-sm font-sans text-on-surface resize-none min-h-32" 
                          rows={6}
                          defaultValue="Una mezcla magistral de extractos de musgo de roble, bergamota silvestre y notas de sándalo ahumado. Este elixir ha sido destilado en pequeños lotes utilizando métodos tradicionales de alquimia botánica."
                        ></textarea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Media & Stock */}
              <div className="lg:col-span-5 space-y-8">
                {/* Gallery */}
                <div className="bg-surface p-8 rounded-xl shadow-[0px_10px_40px_rgba(29,29,29,0.04)] border border-outline-variant/10">
                  <div className="flex justify-between items-center mb-8">
                    <h4 className="text-2xl font-serif text-primary">Galería</h4>
                    <button className="text-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 hover:translate-y-[-1px] transition-transform">
                      <Plus size={12} />
                      Añadir
                    </button>
                  </div>
                  <div className="aspect-square w-full rounded-lg overflow-hidden relative group cursor-pointer mb-6">
                    <img 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      src={product.image} 
                      alt={product.name}
                    />
                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Edit2 className="text-white" size={32} />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="aspect-square rounded border border-outline-variant/30 bg-surface-container-low flex items-center justify-center cursor-pointer hover:border-primary transition-colors">
                        <ImageIcon className="text-on-surface-variant opacity-40" size={20} />
                      </div>
                    ))}
                    <div className="aspect-square rounded border border-outline-variant/30 border-dashed bg-background flex items-center justify-center cursor-pointer hover:bg-surface-container-low transition-colors">
                      <Plus className="text-on-surface-variant opacity-40" size={20} />
                    </div>
                  </div>
                </div>

                {/* Stock Management */}
                <div className="bg-surface p-8 rounded-xl shadow-[0px_10px_40px_rgba(29,29,29,0.04)] border border-outline-variant/10">
                  <h4 className="text-2xl font-serif text-primary mb-8">Gestión de Stock</h4>
                  <div className="space-y-6">
                    <div className="flex justify-between items-center pb-6 border-b border-outline-variant/20">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Estado Actual</span>
                      <span className="px-4 py-1.5 rounded-full bg-sage-green/20 text-emerald-800 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                        En Stock
                      </span>
                    </div>
                    <div className="flex justify-between items-center py-6 border-b border-outline-variant/20">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Unidades Disponibles</span>
                      <div className="flex items-center gap-6">
                        <button className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-surface-container transition-colors cursor-pointer text-on-surface-variant">
                          <Minus size={16} />
                        </button>
                        <span className="text-xl font-bold text-primary">{product.stockLevel}</span>
                        <button className="w-10 h-10 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-surface-container transition-colors cursor-pointer text-on-surface-variant">
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Alerta de Stock Bajo</span>
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="lowStockAlert" className="sr-only peer" defaultChecked />
                        <div className="w-12 h-6 bg-surface-container-high rounded-full peer peer-checked:after:translate-x-full peer-checked:after:bg-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary transition-colors"></div>
                      </div>
                    </div>
                    <div className="mt-4 p-4 bg-nude-pink/10 rounded-lg flex gap-3 items-start border border-nude-pink/20">
                      <Info className="text-error mt-0.5" size={14} />
                      <p className="text-[10px] font-bold uppercase tracking-widest text-rose-900/70 leading-relaxed">
                        Quedan pocas unidades en el almacén de Barcelona. Considere reponer pronto.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

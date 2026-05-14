import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  TrendingUp, 
  Tag, 
  Layers, 
  Sparkles,
  ArrowRight,
  Upload
} from 'lucide-react';
import Modal from './Modal';

export default function Categories() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const categories = [
    {
      id: '1',
      name: 'Apothecary',
      itemsCount: 124,
      status: 'Activo',
      image: 'https://images.unsplash.com/photo-1595425939223-10884d62baec?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: '2',
      name: 'Florals',
      itemsCount: 86,
      status: 'Activo',
      image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: '3',
      name: 'Home Fragrance',
      itemsCount: 52,
      status: 'Inactivo',
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: '4',
      name: 'Botanical Care',
      itemsCount: 215,
      status: 'Activo',
      image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="flex justify-between items-end mb-20">
        <div>
          <span className="text-[10px] font-bold text-on-surface-variant tracking-[0.2em] uppercase mb-4 block opacity-60">Administración</span>
          <h2 className="text-6xl font-serif text-primary tracking-tight">Categorías</h2>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary text-on-primary px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:translate-y-[-2px] transition-all duration-300 shadow-xl shadow-primary/20 cursor-pointer"
        >
          <Plus size={18} />
          Nueva Categoría
        </button>
      </div>

      {/* Bento-style Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="bg-surface-container-low p-8 rounded-xl ambient-card">
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">Total Categorías</p>
          <p className="text-4xl font-serif text-primary">12</p>
        </div>
        <div className="bg-surface-container-low p-8 rounded-xl ambient-card">
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">Productos Clasificados</p>
          <p className="text-4xl font-serif text-primary">482</p>
        </div>
        <div className="bg-sage-green/10 p-8 rounded-xl border border-sage-green/20 ambient-card">
          <div className="flex justify-between items-start mb-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Tasa de Venta (Home Fragrance)</p>
            <TrendingUp size={16} className="text-emerald-800" />
          </div>
          <p className="text-4xl font-serif text-emerald-800">24% ↑</p>
        </div>
      </div>

      {/* Categories Management Table */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0px_10px_40px_rgba(29,29,29,0.04)] overflow-hidden border border-outline-variant/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/30">
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Nombre de Categoría</th>
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Recuento de Productos</th>
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Estado</th>
                <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-surface-container/20 transition-colors group">
                  <td className="px-8 py-6 border-b border-outline-variant/5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-lg overflow-hidden border border-outline-variant/20 bg-surface-container-low">
                        <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={cat.image} alt={cat.name} />
                      </div>
                      <span className="text-sm font-bold text-primary tracking-wide">{cat.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 border-b border-outline-variant/5 text-sm text-on-surface-variant font-medium">
                    {cat.itemsCount} Items
                  </td>
                  <td className="px-8 py-6 border-b border-outline-variant/5">
                    <span className={`inline-flex items-center px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${
                      cat.status === 'Activo' 
                        ? 'bg-sage-green/20 text-emerald-800' 
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}>
                      {cat.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 border-b border-outline-variant/5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant hover:text-primary transition-all cursor-pointer">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 hover:bg-rose-50 rounded-full text-on-surface-variant hover:text-error transition-all cursor-pointer">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-8 py-6 flex items-center justify-between bg-surface-container-low/20">
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Mostrando 1-4 de 12 categorías</p>
          <div className="flex gap-2">
            <button className="p-2 border border-outline-variant/20 rounded-full hover:bg-surface-container transition-all disabled:opacity-30 cursor-pointer" disabled>
              <ChevronLeft size={18} />
            </button>
            <button className="p-2 border border-outline-variant/20 rounded-full hover:bg-surface-container transition-all cursor-pointer">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Contextual Insights */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="relative overflow-hidden rounded-xl h-72 bg-primary text-on-primary p-10 flex flex-col justify-end group cursor-pointer shadow-2xl shadow-primary/20">
          <div className="absolute inset-0 opacity-40 mix-blend-overlay group-hover:scale-110 transition-transform duration-1000">
            <img 
              className="w-full h-full object-cover" 
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecee?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
              alt="Optimization" 
            />
          </div>
          <div className="relative z-10">
            <h4 className="text-3xl font-serif mb-4">Optimización de Categorías</h4>
            <p className="text-sm font-sans opacity-80 max-w-sm mb-6 leading-relaxed">Analiza el rendimiento de tus colecciones estacionales para mejorar la rotación de inventario botánico.</p>
            <button className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
              Ver reporte completo <ArrowRight size={14} />
            </button>
          </div>
        </div>
        
        <div className="bg-nude-pink/5 border border-nude-pink/20 rounded-xl p-10 flex flex-col justify-center ambient-card">
          <div className="p-3 bg-white w-fit rounded-full mb-6 shadow-sm">
            <Sparkles className="text-primary" size={24} />
          </div>
          <h4 className="text-2xl font-serif text-primary mb-4">Consejo de Curaduría</h4>
          <p className="text-sm font-sans text-on-surface-variant leading-relaxed opacity-80">
            Las categorías con menos de 5 productos pueden diluir la experiencia de marca. Considera agrupar "Fragancias de Verano" dentro de "Home Fragrance" para una navegación más limpia.
          </p>
        </div>
      </div>

      {/* New Category Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Nueva Categoría"
      >
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Nombre de la Categoría</label>
            <input 
              type="text" 
              placeholder="EJ: CUIDADO BOTÁNICO"
              className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Descripción</label>
            <textarea 
              placeholder="Describe el propósito de esta categoría..."
              className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none min-h-24 resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Imagen de Portada</label>
            <div className="border-2 border-dashed border-outline-variant/30 bg-surface-container-low p-8 flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-surface-container transition-colors group">
              <Upload className="text-on-surface-variant opacity-40 group-hover:text-primary group-hover:opacity-100 transition-all" size={24} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant opacity-60">Subir Imagen</span>
            </div>
          </div>

          <button type="submit" className="w-full bg-primary text-on-primary py-4 font-bold uppercase tracking-widest text-xs hover:translate-y-[-1px] transition-transform shadow-xl shadow-primary/10 cursor-pointer">
            Crear Categoría
          </button>
        </form>
      </Modal>
    </div>
  );
}

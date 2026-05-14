import { useState, useEffect } from 'react';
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
  Upload,
  Loader2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import Modal from './Modal';
import { supabase } from '../../lib/supabase';

export default function Categories({ showToast }: { showToast?: (m: string, t?: 'success' | 'error') => void }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  type FormStatus = 'idle' | 'loading' | 'success' | 'error';
  const [catStatus, setCatStatus] = useState<FormStatus>('idle');
  const [catError, setCatError] = useState('');
  const [categoryToDelete, setCategoryToDelete] = useState<any>(null);

  const [categories, setCategories] = useState<any[]>([]);
  const [loadingCats, setLoadingCats] = useState(true);

  useEffect(() => {
    async function load() {
      setLoadingCats(true);
      const { data } = await supabase
        .from('categories')
        .select('id, name, description, image_url, is_active, created_at')
        .order('created_at', { ascending: false });
      setCategories(data || []);
      setLoadingCats(false);
    }
    load();
  }, []);

  const handleDeleteCategory = async () => {
    if (!categoryToDelete) return;
    const { error } = await supabase.from('categories').delete().eq('id', categoryToDelete.id);
    if (!error) {
      setCategories(prev => prev.filter(c => c.id !== categoryToDelete.id));
      if (showToast) showToast('Categoría eliminada con éxito');
    }
    setCategoryToDelete(null);
  };

  const handleSubmitCategory = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCatStatus('loading');
    setCatError('');
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get('name') as string;
    const description = data.get('description') as string;
    const imageUrl = data.get('image_url') as string;

    try {
      const { data: inserted, error } = await supabase.from('categories').insert({
        name,
        description: description || null,
        image_url: imageUrl || null,
        slug: name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now(),
      }).select().single();
      if (error) throw error;
      setCategories(prev => [inserted, ...prev]);
      if (showToast) showToast('Categoría creada con éxito');
      setCatStatus('success');
      form.reset();
      setTimeout(() => {
        setCatStatus('idle');
        setIsModalOpen(false);
      }, 1500);
    } catch (err: any) {
      setCatError(err.message || 'Error al crear la categoría.');
      setCatStatus('error');
    }
  };
  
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

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        <div className="bg-surface-container-low p-8 rounded-xl ambient-card">
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">Total Categorías</p>
          <p className="text-4xl font-serif text-primary">{loadingCats ? '—' : categories.length}</p>
        </div>
        <div className="bg-surface-container-low p-8 rounded-xl ambient-card">
          <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant mb-4">Activas</p>
          <p className="text-4xl font-serif text-primary">{loadingCats ? '—' : categories.filter(c => c.is_active).length}</p>
        </div>
        <div className="bg-sage-green/10 p-8 rounded-xl border border-sage-green/20 ambient-card">
          <div className="flex justify-between items-start mb-4">
            <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Inactivas</p>
            <TrendingUp size={16} className="text-emerald-800" />
          </div>
          <p className="text-4xl font-serif text-emerald-800">{loadingCats ? '—' : categories.filter(c => !c.is_active).length}</p>
        </div>
      </div>

      {/* Categories Table */}
      <div className="bg-surface-container-lowest rounded-xl shadow-[0px_10px_40px_rgba(29,29,29,0.04)] overflow-hidden border border-outline-variant/10">
        {loadingCats ? (
          <div className="flex items-center justify-center py-24">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
          </div>
        ) : categories.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-on-surface-variant">
            <Layers size={40} className="opacity-30" />
            <p className="text-sm font-bold uppercase tracking-widest opacity-50">No hay categorías aún</p>
            <p className="text-xs opacity-40 text-center max-w-xs">Haz clic en "Nueva Categoría" para crear tu primera categoría.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/30">
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Nombre</th>
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Descripción</th>
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Estado</th>
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10">Creada</th>
                  <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/10 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-surface-container/20 transition-colors group">
                    <td className="px-8 py-5 border-b border-outline-variant/5">
                      <div className="flex items-center gap-4">
                        {cat.image_url ? (
                          <div className="w-12 h-12 rounded-lg overflow-hidden border border-outline-variant/20 flex-shrink-0">
                            <img className="w-full h-full object-cover" src={cat.image_url} alt={cat.name} />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-surface-container-low border border-outline-variant/20 flex items-center justify-center flex-shrink-0">
                            <Tag size={16} className="text-outline-variant opacity-40" />
                          </div>
                        )}
                        <span className="text-sm font-bold text-primary">{cat.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 border-b border-outline-variant/5 text-sm text-on-surface-variant">
                      {cat.description || <span className="opacity-30 italic">Sin descripción</span>}
                    </td>
                    <td className="px-8 py-5 border-b border-outline-variant/5">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${
                        cat.is_active ? 'bg-sage-green/20 text-emerald-800' : 'bg-surface-container-high text-on-surface-variant'
                      }`}>
                        {cat.is_active ? 'Activa' : 'Inactiva'}
                      </span>
                    </td>
                    <td className="px-8 py-5 border-b border-outline-variant/5 text-xs text-on-surface-variant">
                      {new Date(cat.created_at).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-8 py-5 border-b border-outline-variant/5 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => setCategoryToDelete(cat)}
                          className="p-2 text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="px-8 py-5 flex items-center justify-between bg-surface-container-low/20 border-t border-outline-variant/10">
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest opacity-60">
            {loadingCats ? 'Cargando...' : `${categories.length} categoría${categories.length !== 1 ? 's' : ''}`}
          </p>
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
        onClose={() => { setIsModalOpen(false); setCatStatus('idle'); setCatError(''); }} 
        title="Nueva Categoría"
      >
        <form className="space-y-5" onSubmit={handleSubmitCategory}>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Nombre de la Categoría</label>
            <input 
              name="name"
              type="text" 
              placeholder="EJ: CUIDADO BOTÁNICO"
              className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Descripción</label>
            <textarea 
              name="description"
              placeholder="Describe el propósito de esta categoría..."
              className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none min-h-24 resize-none rounded-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">URL de Imagen</label>
            <input 
              name="image_url"
              type="url"
              placeholder="https://..."
              className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none rounded-sm"
            />
          </div>

          {catError && (
            <div className="flex items-center gap-2 text-error text-xs">
              <AlertCircle size={14} />
              <span>{catError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={catStatus === 'loading' || catStatus === 'success'}
            className="w-full bg-primary text-on-primary py-4 font-bold uppercase tracking-widest text-xs hover:translate-y-[-1px] transition-transform shadow-xl shadow-primary/10 cursor-pointer disabled:opacity-70 flex items-center justify-center gap-2 rounded-sm"
          >
            {catStatus === 'loading' && <Loader2 size={16} className="animate-spin" />}
            {catStatus === 'success' && <CheckCircle size={16} />}
            {catStatus === 'loading' ? 'Creando...' : catStatus === 'success' ? '¡Categoría Creada!' : 'Crear Categoría'}
          </button>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      {categoryToDelete && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-surface/40 backdrop-blur-md" onClick={() => setCategoryToDelete(null)}></div>
          <div className="relative bg-surface-container-high p-10 rounded-2xl shadow-2xl max-w-md w-full border border-outline-variant/30 animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center text-error mb-6">
                <Trash2 size={32} />
              </div>
              <h3 className="text-2xl font-serif text-primary mb-3">¿Eliminar Categoría?</h3>
              <p className="text-sm font-sans text-on-surface-variant leading-relaxed mb-8">
                Esta acción eliminará la categoría <span className="font-bold text-primary">"{categoryToDelete.name}"</span> de forma permanente. Los productos asociados no se eliminarán pero quedarán sin categoría.
              </p>
              <div className="flex gap-4 w-full">
                <button 
                  onClick={() => setCategoryToDelete(null)}
                  className="flex-1 px-6 py-3 border border-outline text-on-surface-variant font-bold text-xs uppercase tracking-widest hover:bg-surface-container transition-colors rounded-sm cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleDeleteCategory}
                  className="flex-1 px-6 py-3 bg-error text-white font-bold text-xs uppercase tracking-widest hover:bg-error/90 transition-colors rounded-sm shadow-lg shadow-error/10 cursor-pointer"
                >
                  Confirmar Borrado
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

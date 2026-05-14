import { Product, ProductStatus } from '../types';
import { Search, ChevronLeft, ChevronRight, Edit2, Trash2, Package } from 'lucide-react';
import { useState, useEffect } from 'react';
import Modal from './Modal';
import { supabase } from '../../lib/supabase';
import { formatCLP } from '../../lib/format';

interface InventoryTableProps {
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
  refreshTrigger?: number;
}

export default function InventoryTable({ onEdit, onDelete, refreshTrigger }: InventoryTableProps) {
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const { data } = await supabase
        .from('products')
        .select('id, name, description, sku, price, stock_quantity, is_active, image_url, categories(name)')
        .order('created_at', { ascending: false });

      const mapped: Product[] = (data || []).map((p: any) => ({
        id: p.id,
        name: p.name,
        subtitle: p.description || '',
        sku: p.sku || '',
        category: p.categories?.name || 'Sin categoría',
        stockLevel: p.stock_quantity ?? 0,
        stockPercentage: Math.min(100, Math.round((p.stock_quantity ?? 0) / 2)),
        price: formatCLP(p.price || 0),
        status: (p.stock_quantity ?? 0) === 0
          ? ProductStatus.OUT_OF_STOCK
          : (p.stock_quantity ?? 0) < 10
          ? ProductStatus.LOW_STOCK
          : ProductStatus.IN_STOCK,
        image: p.image_url || '',
      }));

      setProducts(mapped);
      setLoading(false);
    }
    load();
  }, [refreshTrigger]);

  const handleDelete = async (id: string) => {
    await supabase.from('products').delete().eq('id', id);
    setProducts(prev => prev.filter(p => p.id !== id));
    onDelete(id);
  };
  const getStatusColor = (status: ProductStatus) => {
    switch (status) {
      case ProductStatus.IN_STOCK:
        return 'text-sage-green';
      case ProductStatus.LOW_STOCK:
        return 'text-error';
      case ProductStatus.OUT_OF_STOCK:
        return 'text-on-surface-variant opacity-50';
      default:
        return 'text-on-surface-variant';
    }
  };

  const getStatusDotColor = (status: ProductStatus) => {
    switch (status) {
      case ProductStatus.IN_STOCK:
        return 'bg-sage-green';
      case ProductStatus.LOW_STOCK:
        return 'bg-error';
      case ProductStatus.OUT_OF_STOCK:
        return 'bg-on-surface-variant/30';
      default:
        return 'bg-outline-variant';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-on-surface-variant bg-surface-container-lowest rounded-xl border border-outline-variant/20">
        <Package size={40} className="opacity-30" />
        <p className="text-sm font-bold uppercase tracking-widest opacity-50">No hay productos en el catálogo</p>
        <p className="text-xs opacity-40 text-center max-w-xs">Haz clic en "Nuevo Producto" para añadir tu primer producto.</p>
      </div>
    );
  }

  return (
    <div className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/20 ambient-card animate-fade-in mt-12">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-surface-container-low border-b border-outline-variant/20">
            <th className="px-6 py-5 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">Producto</th>
            <th className="px-6 py-5 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">SKU</th>
            <th className="px-6 py-5 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">Categoría</th>
            <th className="px-6 py-5 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">Nivel de Stock</th>
            <th className="px-6 py-5 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">Precio</th>
            <th className="px-6 py-5 text-[10px] font-sans font-bold text-on-surface-variant uppercase tracking-widest">Estado</th>
            <th className="px-6 py-5 w-32"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/10">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-surface-bright transition-colors group">
              <td className="px-6 py-2">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-lg bg-surface-container overflow-hidden border border-outline-variant/10">
                    <img 
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" 
                      src={product.image} 
                      alt={product.name}
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-primary">{product.name}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-xs font-semibold text-on-surface-variant">{product.sku}</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-[10px] font-bold uppercase tracking-tight">
                  {product.category}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="w-32 h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000" 
                    style={{ width: `${product.stockPercentage}%` }}
                  ></div>
                </div>
                <div className={`mt-2 text-xs font-bold ${product.status === ProductStatus.LOW_STOCK ? 'text-error' : 'text-on-surface-variant'}`}>
                  {product.stockLevel} unidades
                </div>
              </td>
              <td className="px-6 py-4 text-sm font-bold text-primary">{product.price}</td>
              <td className="px-6 py-4">
                <div className={`flex items-center gap-2 ${getStatusColor(product.status)}`}>
                  <span className={`w-2 h-2 rounded-full ${getStatusDotColor(product.status)}`}></span>
                  <span className="text-[10px] font-bold uppercase tracking-tight">{product.status}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => onEdit(product)}
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                  >
                    <Edit2 size={16} />
                    Editar
                  </button>
                  <button 
                    onClick={() => setProductToDelete(product)}
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-error transition-colors cursor-pointer"
                  >
                    <Trash2 size={16} />
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Pagination */}
      <div className="px-6 py-5 border-t border-outline-variant/10 flex items-center justify-between bg-surface-container-low/5">
        <div className="text-xs font-medium text-on-surface-variant">Mostrando {products.length} producto{products.length !== 1 ? 's' : ''}</div>
      </div>
      
      {/* Confirmation Modal */}
      <Modal 
        isOpen={!!productToDelete} 
        onClose={() => setProductToDelete(null)} 
        title="Eliminar Producto"
      >
        <div className="space-y-6">
          <p className="text-sm font-sans text-on-surface-variant">
            ¿Estás seguro de que deseas eliminar <strong>{productToDelete?.name}</strong>? Esta acción no se puede deshacer.
          </p>
          <div className="flex justify-end gap-4 pt-8 border-t border-outline-variant/20">
            <button 
              onClick={() => setProductToDelete(null)}
              className="px-6 py-3 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              onClick={async () => {
                if (productToDelete) {
                  await handleDelete(productToDelete.id);
                  setProductToDelete(null);
                }
              }}
              className="px-6 py-3 bg-error text-white text-[11px] font-bold uppercase tracking-widest hover:bg-red-700 transition-colors cursor-pointer rounded-md"
            >
              Sí, Eliminar
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

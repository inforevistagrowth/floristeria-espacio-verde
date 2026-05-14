import { Product, ProductStatus } from '../types';
import { Search, ChevronLeft, ChevronRight, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';
import Modal from './Modal';

interface InventoryTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export default function InventoryTable({ products, onEdit, onDelete }: InventoryTableProps) {
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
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
              <td className="px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded bg-surface-container overflow-hidden">
                    <img 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      src={product.image} 
                      alt={product.name}
                    />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-primary">{product.name}</div>
                    <div className="text-xs text-on-surface-variant opacity-60">{product.subtitle}</div>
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
        <div className="text-xs font-medium text-on-surface-variant">Mostrando 1 a 4 de 124 productos</div>
        <div className="flex gap-2">
          <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/30 hover:bg-surface-container transition-colors">
            <ChevronLeft size={16} />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-primary text-on-primary text-xs font-bold">1</button>
          <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/30 text-xs font-bold text-on-surface-variant hover:bg-surface-container transition-colors">2</button>
          <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/30 text-xs font-bold text-on-surface-variant hover:bg-surface-container transition-colors">3</button>
          <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/30 hover:bg-surface-container transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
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
              onClick={() => {
                if (productToDelete) {
                  onDelete(productToDelete.id);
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

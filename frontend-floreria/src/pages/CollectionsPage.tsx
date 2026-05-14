import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { PRODUCTS, Product } from "../constants";
import { ArrowRight, Loader2 } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useEffect } from "react";
import { formatCLP } from "../lib/format";

interface CollectionsPageProps {
  onProductClick: (product: Product) => void;
  products: Product[];
  loading: boolean;
}

const CATEGORIES = [
  "Todos",
  "Serie Boticaria",
  "Colección Signature",
  "Escultura Botánica",
  "Selecciones de Temporada",
  "Botánicos Secos",
  "Grandes Ocasiones"
];

export default function CollectionsPage({ onProductClick, products, loading }: CollectionsPageProps) {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [categories, setCategories] = useState<string[]>(["Todos"]);

  useEffect(() => {
    async function loadCategories() {
      const { data: catData } = await supabase
        .from('categories')
        .select('name')
        .eq('is_active', true)
        .order('name');
      
      if (catData) {
        setCategories(["Todos", ...catData.map(c => c.name)]);
      }
    }
    loadCategories();
  }, []);

  const filteredProducts = activeCategory === "Todos" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="space-y-16">
        {/* Header Section */}
        <section className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-serif tracking-tight text-neutral-900 leading-tight">
            Colecciones <br />
            <span className="italic text-neutral-400">Botánicas</span>
          </h1>
          <p className="mt-8 text-[15px] font-sans text-neutral-500 leading-relaxed uppercase tracking-[1px]">
            Explora nuestras curadurías estacionales y diseños permanentes, cada uno imbuido de una narrativa floral única.
          </p>
        </section>

        {/* Filter Section */}
        <section className="flex flex-wrap gap-x-8 gap-y-4 border-b border-f-outline-variant pb-8 font-sans">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`text-[11px] uppercase font-bold tracking-[2px] transition-all relative py-2 ${
                activeCategory === category ? "text-black" : "text-neutral-400 hover:text-neutral-600"
              }`}
            >
              {category}
              {activeCategory === category && (
                <motion.div 
                  layoutId="activeCategory"
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-black"
                />
              )}
            </button>
          ))}
        </section>

        {loading ? (
          <div className="py-40 flex flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-primary" size={32} />
            <p className="text-xs uppercase tracking-widest font-bold opacity-30">Cargando colección...</p>
          </div>
        ) : (
          <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-8 md:gap-y-16">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  className="group cursor-pointer space-y-6"
                  onClick={() => onProductClick(product)}
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100 relative">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                    <div className="absolute bottom-8 right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl">
                        <ArrowRight size={20} className="text-black" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1 px-1">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1">
                      <h3 className="text-[12px] md:text-[14px] font-bold text-neutral-900 uppercase tracking-[1px] truncate">{product.name}</h3>
                      <p className="text-[12px] md:text-[14px] font-medium text-neutral-600">{formatCLP(product.price)}</p>
                    </div>
                    <p className="text-[10px] md:text-[11px] text-neutral-400 uppercase tracking-[1.5px] font-medium italic truncate">{product.category}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </section>
        )}

        {filteredProducts.length === 0 && (
          <div className="py-40 text-center space-y-4">
            <p className="text-[14px] font-serif italic text-neutral-400">Inmóvil, como un jardín sin tiempo...</p>
            <p className="text-[11px] uppercase tracking-[2px] font-bold text-neutral-300">No hay especímenes en esta categoría actualmente</p>
          </div>
        )}
      </div>
    </motion.main>
  );
}

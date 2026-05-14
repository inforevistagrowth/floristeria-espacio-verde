import { motion } from "motion/react";
import { ChevronRight, Plus } from "lucide-react";
import { Product } from "../constants";
import { useState } from "react";
import Calendar from "../components/Calendar";
import { formatCLP, formatDate } from "../lib/format";

interface ProductDetailsPageProps {
  product: Product;
  onAddToCart: () => void;
}

export default function ProductDetailsPage({ product, onAddToCart }: ProductDetailsPageProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 min-h-screen"
    >
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
        {/* Gallery Side */}
        <section className="lg:w-[50%] lg:sticky lg:top-20 lg:h-[calc(100vh-80px)] overflow-hidden border-r border-f-outline-variant flex items-center justify-center p-8 md:p-16">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full max-w-md aspect-square object-cover brightness-105 rounded-3xl shadow-sm"
          />
        </section>

        {/* Details Side */}
        <section className="lg:w-[50%] p-12 md:p-20 overflow-y-auto">
          <div className="max-w-[480px]">
            <nav className="flex items-center space-x-2 text-f-secondary text-[11px] mb-12 uppercase tracking-[1px] font-sans">
              <span>Colección</span>
              <ChevronRight size={10} />
              <span className="text-f-primary">{product.category}</span>
            </nav>

            <h1 className="text-4xl font-serif tracking-tight text-f-primary mb-3 leading-tight">{product.name}</h1>
            <div className="text-xl font-sans text-f-primary mb-12">{formatCLP(product.price)}</div>
            
            <p className="text-[14px] text-f-on-surface-variant mb-16 leading-[1.6] font-sans">
              {product.description} Un arreglo intencional que explora la intersección de la forma orgánica y la precisión arquitectónica.
            </p>

            {/* Customization */}
            <div className="space-y-12 mb-20 font-sans">
              <div className="space-y-6">
                <label className="block text-[12px] text-neutral-900 font-bold uppercase tracking-[1px]">Parámetros de Entrega</label>
                <div className="pt-2">
                  <Calendar 
                    selectedDate={selectedDate}
                    onDateSelect={setSelectedDate}
                  />
                  {selectedDate && (
                    <p className="mt-4 text-[12px] text-neutral-500 italic capitalize">
                      Entrega programada para el {formatDate(selectedDate)}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-[12px] text-neutral-900 font-bold uppercase tracking-[1px]">Inscripción</label>
                <textarea 
                  className="w-full bg-transparent border-b border-f-outline-variant py-4 focus:border-f-primary transition-colors text-[14px] outline-none resize-none font-sans" 
                  placeholder="Escriba su mensaje..." 
                  rows={2}
                ></textarea>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mb-24">
              <button 
                onClick={onAddToCart}
                className="w-full bg-[#238D1F] text-white py-5 text-[13px] font-sans font-medium uppercase tracking-[1px] hover:brightness-110 transition-all"
              >
                Añadir a la Colección
              </button>
            </div>

            {/* Upsell */}
            <div className="py-16 border-t border-f-outline-variant">
              <h3 className="font-serif text-lg tracking-tight text-f-primary mb-8">Completa el Arreglo</h3>
              <div className="grid grid-cols-2 gap-8">
                <div className="group cursor-pointer">
                  <div className="aspect-square bg-f-secondary overflow-hidden mb-4 relative rounded-lg">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmSi3WU7TjhxuG5HeApyjAfBPfrb2DaLz6NZNjLYs7l8CGbW0ViV5WgUzkY0EWtgFfzKSBMlJqkl2gVy1_e1aWOIZcQAaQ2MY85KFjstGXkLbr7Jpqoho9icc-ssmYubiuORnrWTpGMPcxKD8fylkOxr8m23M6pFi-3Z6HE3x79rp_7WnY4Ono5jGd6mvCa69wnjCHouldj9BwodOU-88xnwhha184sTILThFexsiJuTlqaN-fc8P-4sg2tQFYSYygywSLsU2JoHjj" 
                      alt="Trufas Artesanales"
                      className="w-full h-full object-cover brightness-105 transition-transform duration-500 group-hover:scale-110"
                    />
                    <button className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="font-serif text-sm">Trufas Artesanales</div>
                  <div className="font-sans text-xs text-f-on-surface-variant">{formatCLP(15990)}</div>
                </div>
                <div className="group cursor-pointer">
                  <div className="aspect-square bg-f-secondary overflow-hidden mb-4 relative rounded-lg">
                    <img 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_nQfz_n46_ZRDRdXXqcRyGqFOkSnGHyAXD-CbFgcVXC5XIdznv3YuzZfE1x57iEfCbziNoZqWAMPbPkKk5zGk5vGowva-P6MAA2h_jTodUonpdC8tlN0G3J9lXxa2X9KfAdmnygiCIJV7gmyHbvtrLmA2feEZgjfR3VprrGxFDFuIZBR5YMeyXWL0WT8WJrw9QJ7DAZ2rudVkHjJJyvv0AUTQP6SfDAtyqmxVQqc18qR4NyFJcOXfyBucoQ6oXSbr0rrif_XINUbY" 
                      alt="Jarrón de Cerámica Arena"
                      className="w-full h-full object-cover brightness-105 transition-transform duration-500 group-hover:scale-110"
                    />
                    <button className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="font-serif text-sm">Jarrón de Cerámica Arena</div>
                  <div className="font-sans text-xs text-f-on-surface-variant">{formatCLP(28990)}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.main>
  );
}

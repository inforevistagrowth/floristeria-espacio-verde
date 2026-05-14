import { motion } from 'motion/react';
import { PRODUCTS, Product } from '../constants';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Truck, 
  Leaf, 
  ShieldCheck, 
  Heart, 
  Star,
  Instagram,
  Share2,
  Mail,
  Loader2
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useEffect, useState } from 'react';
import { formatCLP } from '../lib/format';

interface HomePageProps {
  onExplore: () => void;
  onProductClick: (product: Product) => void;
  products: Product[];
  loading: boolean;
}

export default function HomePage({ onExplore, onProductClick, products, loading }: HomePageProps) {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full"
    >
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdkVerChYF4P8KibsS1Ck7gSR9r93iPQLBTprK421pl2AR4H7EnxgfIh8sOsVh_nTrpJS0Xc6qCcXqtTBWUVhzPbveiYdH8xqrkCbGWq8-_xnrm17yKjmliLFiRb1FkWo28xOgTMl3wqc0E6ivRBmvMtStDFjTJ-78JeBjNOwGYE_cIIwaP09vLlCVRzDXLXPXF8QB_wfcwPUU5uOa3JByJ6u70v2enm2IcMgFDlZD71q4DSzhNbbYAemxBhZAEsBTLNalVwLn0N_c"
            alt="Hero Bouquet"
          />
          <div className="absolute inset-0 bg-black/25"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-[40px] md:text-[64px] font-serif text-white mb-12 max-w-4xl mx-auto leading-[1.1] tracking-tight"
          >
            Flores que hablan por ti
          </motion.h1>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col md:flex-row gap-6 justify-center items-center"
          >
            <button 
              onClick={onExplore}
              className="w-full md:w-52 py-3.5 bg-[#238D1F] text-white font-sans text-xs uppercase tracking-widest hover:brightness-110 hover:-translate-y-1 transition-all"
            >
              Comprar ahora
            </button>
            <button 
              onClick={onExplore}
              className="w-full md:w-52 py-3.5 border border-white text-white font-sans text-xs uppercase tracking-widest hover:bg-white/10 transition-colors"
            >
              Ver colecciones
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories - Bento Grid */}
      <section className="py-24 px-6 md:px-16 max-w-[1280px] mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-serif text-f-primary mb-2">Colecciones</h2>
          <p className="text-lg font-sans text-f-on-surface-variant">Botánica seleccionada por expertos.</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 gap-4 md:gap-6 h-auto md:h-[600px]">
          {/* Rosas */}
          <div className="col-span-2 md:col-span-2 md:row-span-2 relative group overflow-hidden bg-f-secondary rounded-lg cursor-pointer h-64 md:h-full">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN7I3sPId2U8niRKsIfaRYTyumHB7c5K3VXC3-YI4z1SD6PA4nE3rJiPj1Mof2H9nL1u9XDPRjMiBLdb3KTlRV0r2ZH9EFa5XTmrpjFnvouqkJbVW3XjZWddzOQCEcRWwFXwmBukUgDB1PP173Txz-BwJmUL5MowqCMqg4VfNwKHnKJXbff3ppFC-sfxkfSij0e5QcWBPYLjU3c6-kn_9tRyKMGliUBPZ1B4omyBZ7LBwmMh1mz4YlqK1nYXRZaz0M8hH2RuVul4h7"
                alt="Colección Rosas"
              />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-8">
              <span className="text-white text-2xl font-serif mb-2">Rosas</span>
              <div 
                className="text-white text-xs font-sans uppercase tracking-[2px] flex items-center gap-2"
              >
                Explorar <ArrowRight size={14} />
              </div>
            </div>
          </div>

          {/* Ramos Premium */}
          <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden bg-f-secondary rounded-lg cursor-pointer">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFjsiysXEdUtmT6g5UtfQ68ayL_2a-D4zw6iBMKxjLidvqAjRs_3gcEvJh35Axuut21y8unTLxMRcoEDNjnfDFGeUwxyweZuG6JmyPiZI2a_Bme_a61M3WyiOxPISCQaMGbU0kMSO5jvVNmim70Mdf9Zko7qFKUlWxfZc2jHP5BzWn5V33Zwn1Uk1SR3LO6U4rIsjjJUFYSrujTp-5G_vvW7-zLBatR-MqFPswAo0WFSXP1SlBqN_8Am3cfDpIzcFcoLPlfM5J6iMm"
              alt="Ramos Premium"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-6">
              <span className="text-white text-xl font-serif">Ramos Premium</span>
            </div>
          </div>

          {/* Cumpleaños */}
          <div className="md:col-span-1 md:row-span-1 relative group overflow-hidden bg-f-secondary rounded-lg cursor-pointer">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6F_BWezInnS4b20pcv4Stbw41IIqPBk8ruWfxgXqJTSIzqmNZBwkxoBP_xm5LARedqvX0dPyvNVA_TnJhTGeFTxy7FjkYy-Pe6bC_nRLjtcrRkwLKAxEIvshU9ykdSE2LlRksSVY0BUeuDUE1vBrjdOYsAVOdSwORQzkg4zFqX6Hf1Y3qiX8yOKNc3EQygloWQQ1fr1ovYxwps2YaKR5TNBOvcrBsJ9BdXiL7RY-hT6uUo6DDCmjw07DcDX58p49wcn4v_w7gytAC"
              alt="Cumpleaños"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-6">
              <span className="text-white text-xl font-serif">Cumpleaños</span>
            </div>
          </div>

          {/* Corporativos */}
          <div className="relative group overflow-hidden bg-f-secondary rounded-lg cursor-pointer">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNpQDF3YYxplvlda381JGSzlYd2U1e2JmMBQYUJVBHANF1Mj_Iw2nipybd8wVa87yX_vpcscR0-mJkVNq0800DdaI2KdD5cFnBog8HaaEq4wu-tSMJObrfTx9GvSmK0HsqOrNcp29QTC3UKtsGecdnom95kxbRAQSbOaTeDYSMa4YyI3xhZcGaZeNwEKoQdbG5Si9u5y5KYnN6yw0UCgtY7KoEsz3C9Hg1U1tnSRKINq8SxCVF45x2CutCa9m2o-BDiBhRKbD0xUoC"
              alt="Corporativos"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-6">
              <span className="text-white text-lg font-serif">Corporativos</span>
            </div>
          </div>

          {/* Elegantes */}
          <div className="relative group overflow-hidden bg-f-secondary rounded-lg cursor-pointer">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnzUdWIbToCRApLh1yPW_7-qA5vJto1gjW_-gQfpsHnhSxURMnrmAV8wWO8qbvsREtsaIf-SfI65GG6wO6sALUb5F2OGs-BwUQM-eb9wSk7HlK-T4SazP_BfUkX1jiGAfnPneCRxgTYa1ZDvoSp7Ff3Kx8OHSJWj7QfT43pkZE0kY4RBZVX6e-i_n688PXFojrZZDlvr1OYz4NhS4ThBTOGlfIgpdM8pUAGUIg_Ktf5Qk2Fpjzgnd-yoloaRP6MIqq50jUzB_HYeU6"
              alt="Elegantes"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-6">
              <span className="text-white text-lg font-serif">Elegantes</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Slider Concept */}
      <section className="py-24 bg-f-secondary/10">
        <div className="px-6 md:px-16 max-w-[1280px] mx-auto overflow-hidden">
            <div className="mb-12">
              <h2 className="text-4xl font-serif text-f-primary mb-2">Nuestras Creaciones</h2>
              <p className="text-lg font-sans text-f-on-surface-variant">Diseños exclusivos de temporada.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 pb-12 min-h-[400px]">
            {loading ? (
              <div className="col-span-full flex flex-col items-center justify-center gap-4 py-20">
                <Loader2 className="animate-spin text-primary" size={32} />
                <p className="text-xs uppercase tracking-widest font-bold opacity-30">Cargando creaciones...</p>
              </div>
            ) : products.length > 0 ? (
              products.map((product) => (
                <motion.div 
                  key={product.id}
                  className="group cursor-pointer"
                  onClick={() => onProductClick(product)}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-f-secondary mb-6 rounded-lg">
                    <img 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      src={product.image} 
                      alt={product.name}
                    />
                  </div>
                  <h3 className="text-base md:text-xl font-serif text-f-primary mb-1 truncate px-1">{product.name}</h3>
                  <p className="text-[11px] md:text-sm font-sans text-f-on-surface-variant mb-1 md:mb-2 truncate px-1">{product.category}</p>
                  <p className="text-[13px] md:text-sm font-sans font-medium text-f-primary px-1">{formatCLP(product.price)}</p>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-20 italic text-neutral-400 font-serif">
                Próximamente nuevas colecciones...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-6 md:px-16 max-w-[1280px] mx-auto border-b border-f-outline-variant">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 text-f-on-surface-variant">
              <Truck size={36} />
            </div>
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-f-primary mb-3">Entrega rápida</h4>
            <p className="text-sm font-sans text-f-on-surface-variant">Envíos el mismo día en pedidos antes de las 14:00.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 text-f-on-surface-variant">
              <Leaf size={36} />
            </div>
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-f-primary mb-3">Flores frescas</h4>
            <p className="text-sm font-sans text-f-on-surface-variant">Seleccionadas cada mañana de productores locales.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 text-f-on-surface-variant">
              <ShieldCheck size={36} />
            </div>
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-f-primary mb-3">Pago seguro</h4>
            <p className="text-sm font-sans text-f-on-surface-variant">Tus transacciones están protegidas por encriptación avanzada.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 text-f-on-surface-variant">
              <Heart size={36} />
            </div>
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-f-primary mb-3">Atención personalizada</h4>
            <p className="text-sm font-sans text-f-on-surface-variant">Diseñamos arreglos a medida para momentos especiales.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-f-background">
        <div className="px-6 md:px-16 max-w-[1280px] mx-auto">
          <h2 className="text-4xl font-serif text-f-primary text-center mb-16">Historias de Espacio Verde</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { text: "La calidad de las rosas es insuperable. Duraron frescas casi dos semanas. Un detalle realmente premium.", author: "Valentina R." },
              { text: "Compré un arreglo para un evento corporativo y superó todas mis expectativas. Minimalista y elegante.", author: "Alejandro M." },
              { text: "El servicio de entrega es impecable. El repartidor fue sumamente cuidadoso y puntual.", author: "Sofía L." }
            ].map((t, i) => (
              <div key={i} className="p-10 bg-white border border-f-outline-variant rounded-lg shadow-sm">
                <div className="flex gap-1 mb-6 text-f-primary">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                </div>
                <p className="text-lg font-serif italic text-f-on-surface-variant mb-8 leading-relaxed">"{t.text}"</p>
                <span className="text-xs font-sans font-bold uppercase tracking-widest text-f-primary">— {t.author}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-24">
        <div className="px-6 md:px-16 max-w-[1280px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-serif text-f-primary">@espacioverdefloristeria</h2>
            <p className="text-xs font-sans text-f-on-surface-variant uppercase tracking-widest mt-2">Síguenos en Instagram</p>
          </div>
          
          <div className="w-full max-w-4xl mx-auto rounded-xl overflow-hidden border border-f-outline-variant shadow-sm bg-white no-scrollbar">
            <iframe 
              src="https://www.instagram.com/espacioverdefloristeria/embed" 
              className="w-full h-[600px] border-none no-scrollbar"
              allow="encrypted-media"
              title="Instagram Feed"
            ></iframe>
            <div className="p-4 text-center border-t border-f-outline-variant bg-f-secondary/5">
              <a 
                href="https://www.instagram.com/espacioverdefloristeria/?hl=es" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[11px] font-sans font-bold uppercase tracking-widest text-f-primary hover:opacity-70 transition-opacity"
              >
                Ver Perfil Completo
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer-like Final Section */}
      <section className="py-24 bg-f-secondary/20 mt-12 border-t border-f-outline-variant">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-3xl font-serif text-f-primary">Espacio Verde</div>
          <div className="flex gap-8">
            <Instagram size={20} className="text-f-on-surface-variant hover:text-f-primary cursor-pointer transition-colors" />
            <Share2 size={20} className="text-f-on-surface-variant hover:text-f-primary cursor-pointer transition-colors" />
            <Mail size={20} className="text-f-on-surface-variant hover:text-f-primary cursor-pointer transition-colors" />
          </div>
          <div className="text-sm font-sans text-f-on-surface-variant">© 2024 Espacio Verde Floristería. Definido por la Naturaleza.</div>
        </div>
      </section>
    </motion.main>
  );
}

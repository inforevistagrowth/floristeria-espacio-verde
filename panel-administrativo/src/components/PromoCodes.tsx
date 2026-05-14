import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Ticket, 
  Filter, 
  Download, 
  Tag, 
  Leaf, 
  Sparkles, 
  Edit3, 
  Eye, 
  Trash2, 
  Plus 
} from 'lucide-react';
import Modal from './Modal';

export default function PromoCodes() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState<any>(null);

  const handleEdit = (promo: any) => {
    setSelectedPromo(promo);
    setIsEditModalOpen(true);
  };

  return (
    <div className="animate-fade-in space-y-20">
      {/* Creation & Metrics Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Coupon Form Column */}
        <div className="lg:col-span-5 bg-surface-container-low p-10 rounded-xl ambient-card">
          <header className="mb-10">
            <h3 className="text-3xl font-serif text-primary mb-2">Nuevo Cupón</h3>
            <p className="text-sm font-sans text-on-surface-variant leading-relaxed">
              Define los parámetros de tu próxima campaña promocional.
            </p>
          </header>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">CÓDIGO DEL CUPÓN</label>
              <input 
                className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-2xl font-serif transition-all placeholder:text-outline-variant uppercase outline-none" 
                placeholder="EJ: BOTANICA20" 
                type="text"
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">TIPO DE DESCUENTO</label>
                <select className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-sm outline-none cursor-pointer">
                  <option>Porcentaje (%)</option>
                  <option>Cantidad Fija ($)</option>
                  <option>Envío Gratis</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">VALOR</label>
                <input 
                  className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-sm outline-none" 
                  placeholder="20" 
                  type="number"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">FECHA DE EXPIRACIÓN</label>
              <input 
                className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-sm outline-none cursor-pointer appearance-none" 
                type="date"
              />
            </div>
            <div className="pt-4 border-t border-outline-variant/10 mt-6">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-primary mb-6">Reglas de Uso</h4>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">COMPRA MÍNIMA (€)</label>
                  <input 
                    className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-sm outline-none" 
                    placeholder="50.00" 
                    type="number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">LÍMITE POR CLIENTE</label>
                  <input 
                    className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-sm outline-none" 
                    placeholder="1" 
                    type="number"
                  />
                </div>
              </div>
            </div>
            <button className="w-full bg-primary text-on-primary text-xs font-bold uppercase tracking-widest py-4 rounded-sm hover:translate-y-[-2px] transition-transform duration-200 mt-8 shadow-xl shadow-primary/10 cursor-pointer" type="submit">
              CREAR CUPÓN
            </button>
          </form>
        </div>

        {/* Metrics Overview Column */}
        <div className="lg:col-span-7 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Metric Card 1 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface-bright border border-outline-variant/20 p-8 rounded-xl flex flex-col justify-between h-52 group hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 ambient-card"
            >
              <div className="flex justify-between items-start">
                <div className="p-3 bg-secondary-container/30 rounded-full">
                  <TrendingUp className="text-sage-green" size={24} />
                </div>
                <span className="text-emerald-800 bg-sage-green/20 px-2 py-1 rounded text-[10px] font-bold">+12.4%</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Impacto Total Ventas</p>
                <h3 className="text-5xl font-serif text-primary tracking-tight">45.280 €</h3>
              </div>
            </motion.div>
            {/* Metric Card 2 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-surface-bright border border-outline-variant/20 p-8 rounded-xl flex flex-col justify-between h-52 group hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 ambient-card"
            >
              <div className="flex justify-between items-start">
                <div className="p-3 bg-secondary-container/30 rounded-full">
                  <Ticket className="text-sage-green" size={24} />
                </div>
                <span className="text-amber-800 bg-secondary-container px-2 py-1 rounded text-[10px] font-bold tracking-widest">ACTIVOS</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Canjes Realizados</p>
                <h3 className="text-5xl font-serif text-primary tracking-tight">1.248</h3>
              </div>
            </motion.div>
          </div>

          {/* Featured Image Box */}
          <div className="relative rounded-xl overflow-hidden h-[344px] group shadow-2xl">
            <img 
              alt="Botanical Art" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecee?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-10">
              <div className="text-white">
                <h4 className="text-3xl font-serif mb-3 italic">Campaña Primavera 2024</h4>
                <p className="text-sm font-sans opacity-95 max-w-md leading-relaxed text-surface-variant">
                  Nuestros cupones de temporada están generando un 15% más de retención en clientes premium.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Coupons Listing */}
      <section className="space-y-10">
        <div className="flex justify-between items-end border-b border-outline-variant/20 pb-6">
          <h3 className="text-4xl font-serif text-primary">Cupones Activos</h3>
          <div className="flex gap-6">
            <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-all cursor-pointer">
              <Filter size={14} />
              Filtrar
            </button>
            <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-all cursor-pointer">
              <Download size={14} />
              Exportar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto pb-4">
          <table className="w-full text-left border-separate border-spacing-y-3">
            <thead>
              <tr className="text-on-surface-variant text-[10px] font-bold uppercase tracking-[0.2em]">
                <th className="pb-4 px-6">CÓDIGO</th>
                <th className="pb-4 px-6">DETALLES</th>
                <th className="pb-4 px-6">ESTADO</th>
                <th className="pb-4 px-6">RENDIMIENTO</th>
                <th className="pb-4 px-6">EXPIRACIÓN</th>
                <th className="pb-4 px-6 text-right">ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {/* Coupon Row 1 */}
              <tr className="bg-surface-container-lowest group hover:bg-surface-container-low transition-all duration-300 ambient-card">
                <td className="py-6 px-6 rounded-l-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded bg-secondary-container">
                      <Tag className="text-secondary" size={20} />
                    </div>
                    <span className="text-sm font-bold text-primary tracking-widest">MARZO15</span>
                  </div>
                </td>
                <td className="py-6 px-6">
                  <p className="text-sm font-bold text-primary">15% de descuento</p>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mt-1 opacity-60">Mín. 120,00 € • 1 uso</p>
                </td>
                <td className="py-6 px-6">
                  <span className="bg-sage-green/20 text-emerald-800 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest">ACTIVO</span>
                </td>
                <td className="py-6 px-6">
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-primary">452 Canjes</p>
                    <div className="w-32 h-1 bg-outline-variant/20 rounded-full overflow-hidden">
                      <div className="bg-sage-green h-full w-[75%] transition-all duration-1000"></div>
                    </div>
                  </div>
                </td>
                <td className="py-6 px-6">
                  <p className="text-sm font-medium text-on-surface-variant">31 Mar, 2024</p>
                </td>
                <td className="py-6 px-6 rounded-r-xl text-right">
                  <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleEdit({ code: 'MARZO15', type: 'Porcentaje (%)', value: 15 })}
                      className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"><Eye size={18} /></button>
                    <button className="text-on-surface-variant hover:text-error transition-colors cursor-pointer"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
              {/* Coupon Row 2 */}
              <tr className="bg-surface-container-lowest group hover:bg-surface-container-low transition-all duration-300 ambient-card">
                <td className="py-6 px-6 rounded-l-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded bg-secondary-container">
                      <Leaf className="text-secondary" size={20} />
                    </div>
                    <span className="text-sm font-bold text-primary tracking-widest">ECOGIFT</span>
                  </div>
                </td>
                <td className="py-6 px-6">
                  <p className="text-sm font-bold text-primary">Envío Gratuito</p>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mt-1 opacity-60">Sin compra mínima • Ilimitado</p>
                </td>
                <td className="py-6 px-6">
                  <span className="bg-sage-green/20 text-emerald-800 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest">ACTIVO</span>
                </td>
                <td className="py-6 px-6">
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-primary">128 Canjes</p>
                    <div className="w-32 h-1 bg-outline-variant/20 rounded-full overflow-hidden">
                      <div className="bg-sage-green h-full w-[30%] transition-all duration-1000"></div>
                    </div>
                  </div>
                </td>
                <td className="py-6 px-6">
                  <p className="text-sm font-medium text-on-surface-variant">15 Abr, 2024</p>
                </td>
                <td className="py-6 px-6 rounded-r-xl text-right">
                  <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleEdit({ code: 'ECOGIFT', type: 'Envío Gratis', value: 0 })}
                      className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"><Eye size={18} /></button>
                    <button className="text-on-surface-variant hover:text-error transition-colors cursor-pointer"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
              {/* Coupon Row 3 */}
              <tr className="bg-surface-container-lowest group hover:bg-surface-container-low transition-all duration-300 ambient-card">
                <td className="py-6 px-6 rounded-l-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded bg-secondary-container">
                      <Sparkles className="text-secondary" size={20} />
                    </div>
                    <span className="text-sm font-bold text-primary tracking-widest">BIENVENIDA</span>
                  </div>
                </td>
                <td className="py-6 px-6">
                  <p className="text-sm font-bold text-primary">10,00 € de descuento</p>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mt-1 opacity-60">Mín. 50,00 € • 1 uso</p>
                </td>
                <td className="py-6 px-6">
                  <span className="bg-surface-container-highest text-on-surface-variant px-3 py-1 rounded-full text-[10px] font-bold tracking-widest">PAUSADO</span>
                </td>
                <td className="py-6 px-6">
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-primary">2.150 Canjes</p>
                    <div className="w-32 h-1 bg-outline-variant/20 rounded-full overflow-hidden">
                      <div className="bg-primary h-full w-[95%] transition-all duration-1000"></div>
                    </div>
                  </div>
                </td>
                <td className="py-6 px-6">
                  <p className="text-sm font-medium text-on-surface-variant">01 Ene, 2025</p>
                </td>
                <td className="py-6 px-6 rounded-r-xl text-right">
                  <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleEdit({ code: 'BIENVENIDA', type: 'Cantidad Fija ($)', value: 10 })}
                      className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"><Eye size={18} /></button>
                    <button className="text-on-surface-variant hover:text-error transition-colors cursor-pointer"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Floating Action Button */}
      <div className="fixed bottom-16 right-16 z-30">
        <button className="flex items-center gap-3 bg-primary text-on-primary pl-6 pr-8 py-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 font-bold uppercase tracking-widest text-xs cursor-pointer group">
          <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
          CREAR NUEVA REGLA
        </button>
      </div>

      {/* Quick Edit Modal */}
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        title="Edición Rápida"
      >
        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsEditModalOpen(false); }}>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Código del Cupón</label>
            <input 
              type="text" 
              className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none uppercase"
              defaultValue={selectedPromo?.code}
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Valor</label>
              <input 
                type="number" 
                className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none"
                defaultValue={selectedPromo?.value}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Estado</label>
              <select className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none cursor-pointer">
                <option>Activo</option>
                <option>Pausado</option>
                <option>Expirado</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Fecha de Expiración</label>
            <input 
              type="date" 
              className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:border-primary outline-none cursor-pointer"
              defaultValue="2024-03-31"
            />
          </div>

          <button type="submit" className="w-full bg-primary text-on-primary py-4 font-bold uppercase tracking-widest text-xs hover:translate-y-[-1px] transition-transform">
            Guardar Cambios
          </button>
        </form>
      </Modal>
    </div>
  );
}

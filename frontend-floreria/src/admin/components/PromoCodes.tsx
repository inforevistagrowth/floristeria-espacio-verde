import { useState, useEffect } from 'react';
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
  Plus,
  Loader2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import Modal from './Modal';
import { supabase } from '../../lib/supabase';

export default function PromoCodes({ showToast }: { showToast?: (m: string, t?: 'success' | 'error') => void }) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPromo, setSelectedPromo] = useState<any>(null);
  type FormStatus = 'idle' | 'loading' | 'success' | 'error';
  const [couponStatus, setCouponStatus] = useState<FormStatus>('idle');
  const [couponError, setCouponError] = useState('');
  const [couponToDelete, setCouponToDelete] = useState<any>(null);

  const [coupons, setCoupons] = useState<any[]>([]);
  const [couponsLoading, setCouponsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setCouponsLoading(true);
      const { data } = await supabase
        .from('discount_codes')
        .select('*')
        .order('created_at', { ascending: false });
      setCoupons(data || []);
      setCouponsLoading(false);
    }
    load();
  }, []);

  const handleDelete = async () => {
    if (!couponToDelete) return;
    const { error } = await supabase.from('discount_codes').delete().eq('id', couponToDelete.id);
    if (!error) {
      setCoupons(prev => prev.filter(c => c.id !== couponToDelete.id));
      if (showToast) showToast('Cupón eliminado con éxito');
    }
    setCouponToDelete(null);
  };

  const handleEdit = (promo: any) => {
    setSelectedPromo(promo);
    setIsEditModalOpen(true);
  };

  const handleSubmitCoupon = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCouponStatus('loading');
    setCouponError('');
    const form = e.currentTarget;
    const data = new FormData(form);
    const code = (data.get('code') as string).toUpperCase().trim();
    const discountType = data.get('discount_type') as string;
    const discountValue = parseFloat(data.get('discount_value') as string);
    const expiresAt = data.get('expires_at') as string;
    const minPurchase = parseFloat(data.get('min_purchase') as string) || 0;
    const usageLimit = parseInt(data.get('usage_limit') as string) || null;

    try {
      const { data: inserted, error } = await supabase.from('discount_codes').insert({
        code,
        discount_type: discountType,
        discount_value: discountValue,
        expires_at: expiresAt || null,
        min_purchase_amount: minPurchase,
        usage_limit: usageLimit,
        is_active: true,
      }).select().single();
      if (error) throw error;
      setCoupons(prev => [inserted, ...prev]);
      if (showToast) showToast('Cupón creado con éxito');
      setCouponStatus('success');
      form.reset();
      setTimeout(() => setCouponStatus('idle'), 2000);
    } catch (err: any) {
      setCouponError(err.message || 'Error al crear el cupón.');
      setCouponStatus('error');
    }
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
          <form className="space-y-6" onSubmit={handleSubmitCoupon}>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">CÓDIGO DEL CUPÓN</label>
              <input 
                name="code"
                className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-2xl font-serif transition-all placeholder:text-outline-variant uppercase outline-none" 
                placeholder="EJ: BOTANICA20" 
                type="text"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">TIPO DE DESCUENTO</label>
                <select name="discount_type" className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-sm outline-none cursor-pointer">
                  <option value="percentage">Porcentaje (%)</option>
                  <option value="fixed">Cantidad Fija (€)</option>
                  <option value="free_shipping">Envío Gratis</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">VALOR</label>
                <input 
                  name="discount_value"
                  className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-sm outline-none" 
                  placeholder="20" 
                  type="number"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">FECHA DE EXPIRACIÓN</label>
              <input 
                name="expires_at"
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
                    name="min_purchase"
                    className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-sm outline-none" 
                    placeholder="50.00" 
                    type="number"
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">LÍMITE DE USOS (total)</label>
                  <input 
                    name="usage_limit"
                    className="w-full bg-transparent border-b border-outline-variant focus:border-primary focus:ring-0 px-0 py-2 text-sm outline-none" 
                    placeholder="Ilimitado" 
                    type="number"
                    min="1"
                  />
                </div>
              </div>
            </div>
            {couponError && (
              <div className="flex items-center gap-2 text-error text-xs mt-2">
                <AlertCircle size={14} />
                <span>{couponError}</span>
              </div>
            )}
            <button
              className="w-full bg-primary text-on-primary text-xs font-bold uppercase tracking-widest py-4 rounded-sm hover:translate-y-[-2px] transition-transform duration-200 mt-8 shadow-xl shadow-primary/10 cursor-pointer disabled:opacity-70 flex items-center justify-center gap-2"
              type="submit"
              disabled={couponStatus === 'loading' || couponStatus === 'success'}
            >
              {couponStatus === 'loading' && <Loader2 size={16} className="animate-spin" />}
              {couponStatus === 'success' && <CheckCircle size={16} />}
              {couponStatus === 'loading' ? 'CREANDO...' : couponStatus === 'success' ? '¡CUPÓN CREADO!' : 'CREAR CUPÓN'}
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

        {couponsLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
          </div>
        ) : coupons.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-4 text-on-surface-variant">
            <Ticket size={40} className="opacity-30" />
            <p className="text-sm font-bold uppercase tracking-widest opacity-50">No hay cupones creados</p>
            <p className="text-xs opacity-40 text-center max-w-xs">Usa el formulario de arriba para crear tu primer cupón de descuento.</p>
          </div>
        ) : (
          <div className="overflow-x-auto pb-4">
            <table className="w-full text-left border-separate border-spacing-y-3">
              <thead>
                <tr className="text-on-surface-variant text-[10px] font-bold uppercase tracking-[0.2em]">
                  <th className="pb-4 px-6">CÓDIGO</th>
                  <th className="pb-4 px-6">TIPO / VALOR</th>
                  <th className="pb-4 px-6">ESTADO</th>
                  <th className="pb-4 px-6">USOS</th>
                  <th className="pb-4 px-6">EXPIRACIÓN</th>
                  <th className="pb-4 px-6 text-right">ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((coupon) => (
                  <tr key={coupon.id} className="bg-surface-container-lowest group hover:bg-surface-container-low transition-all duration-300 ambient-card">
                    <td className="py-5 px-6 rounded-l-xl">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 flex items-center justify-center rounded bg-secondary-container">
                          <Tag className="text-secondary" size={18} />
                        </div>
                        <span className="text-sm font-bold text-primary tracking-widest">{coupon.code}</span>
                      </div>
                    </td>
                    <td className="py-5 px-6">
                      <p className="text-sm font-bold text-primary">
                        {coupon.discount_type === 'percentage'
                          ? `${coupon.discount_value}% descuento`
                          : coupon.discount_type === 'fixed'
                          ? `${coupon.discount_value?.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })} descuento`
                          : 'Envío gratis'}
                      </p>
                      <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mt-1 opacity-60">
                        {coupon.min_purchase_amount > 0 ? `Mín. ${coupon.min_purchase_amount?.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}` : 'Sin mínimo'}
                        {coupon.usage_limit ? ` • Límite: ${coupon.usage_limit}` : ' • Ilimitado'}
                      </p>
                    </td>
                    <td className="py-5 px-6">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest ${
                        coupon.is_active ? 'bg-sage-green/20 text-emerald-800' : 'bg-surface-container-highest text-on-surface-variant'
                      }`}>
                        {coupon.is_active ? 'ACTIVO' : 'INACTIVO'}
                      </span>
                    </td>
                    <td className="py-5 px-6">
                      <p className="text-xs font-bold text-primary">{coupon.times_used ?? 0} canjes</p>
                    </td>
                    <td className="py-5 px-6">
                      <p className="text-sm font-medium text-on-surface-variant">
                        {coupon.expires_at
                          ? new Date(coupon.expires_at).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })
                          : 'Sin vencimiento'}
                      </p>
                    </td>
                    <td className="py-5 px-6 rounded-r-xl text-right">
                      <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => setCouponToDelete(coupon)}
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
      </section>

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

      {/* Delete Confirmation Modal */}
      {couponToDelete && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-surface/40 backdrop-blur-md" onClick={() => setCouponToDelete(null)}></div>
          <div className="relative bg-surface-container-high p-10 rounded-2xl shadow-2xl max-w-md w-full border border-outline-variant/30 animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center text-error mb-6">
                <Trash2 size={32} />
              </div>
              <h3 className="text-2xl font-serif text-primary mb-3">¿Eliminar Cupón?</h3>
              <p className="text-sm font-sans text-on-surface-variant leading-relaxed mb-8">
                Esta acción eliminará el código promocional <span className="font-bold text-primary">"{couponToDelete.code}"</span> de forma permanente. No se podrá volver a usar en futuras compras.
              </p>
              <div className="flex gap-4 w-full">
                <button 
                  onClick={() => setCouponToDelete(null)}
                  className="flex-1 px-6 py-3 border border-outline text-on-surface-variant font-bold text-xs uppercase tracking-widest hover:bg-surface-container transition-colors rounded-sm cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleDelete}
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

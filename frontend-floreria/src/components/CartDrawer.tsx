import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag, Trash2 } from "lucide-react";
import { Product } from "../constants";
import { formatCLP } from "../lib/format";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Product[];
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

import { useState } from "react";
import { supabase } from "../lib/supabase";

interface DiscountInfo {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
}

export default function CartDrawer({ isOpen, onClose, cart, onRemoveItem, onCheckout }: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [discountInfo, setDiscountInfo] = useState<DiscountInfo | null>(null);
  const [couponError, setCouponError] = useState("");

  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  
  const discount = discountInfo 
    ? (discountInfo.type === 'percentage' 
        ? Math.round(subtotal * (discountInfo.value / 100))
        : discountInfo.value)
    : 0;
    
  const total = subtotal - discount;

  const handleApplyCoupon = async () => {
    setCouponError("");
    if (couponCode.trim().length > 0) {
      try {
        const { data, error } = await supabase
          .from('discount_codes')
          .select('*')
          .eq('code', couponCode.trim().toUpperCase())
          .eq('is_active', true)
          .single();

        if (error || !data) {
          setCouponError("Código inválido");
          return;
        }

        // Check expiry
        const now = new Date();
        if (data.expires_at && new Date(data.expires_at) < now) {
          setCouponError("Código expirado");
          return;
        }

        // Check usage limit
        if (data.usage_limit && data.times_used >= data.usage_limit) {
          setCouponError("Límite de uso alcanzado");
          return;
        }

        setDiscountInfo({
          code: data.code,
          type: data.discount_type as 'percentage' | 'fixed',
          value: Number(data.discount_value)
        });
        setIsCouponApplied(true);
      } catch (err) {
        setCouponError("Error al aplicar código");
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-[450px] bg-white z-[70] shadow-2xl flex flex-col font-sans"
          >
            {/* Header */}
            <div className="p-8 border-b border-f-outline-variant flex justify-between items-center bg-white sticky top-0">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-black" />
                <h2 className="text-xl font-serif tracking-tight text-black">Tu Carrito ({cart.length})</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
                id="close-cart-drawer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-grow overflow-y-auto p-8 space-y-8 no-scrollbar">
              {cart.length > 0 ? (
                cart.map((item, index) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={`${item.id}-${index}`} 
                    className="flex gap-6 items-start group"
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-f-secondary flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="text-[14px] font-bold text-black uppercase tracking-[0.5px] leading-tight">{item.name}</h3>
                        <button 
                          onClick={() => onRemoveItem(index)}
                          className="text-neutral-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-[11px] text-neutral-500 uppercase tracking-[1px]">{item.category}</p>
                      <p className="text-[14px] font-bold text-black mt-2">{formatCLP(item.price)}</p>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20 grayscale opacity-50">
                  <ShoppingBag size={48} />
                  <p className="text-[14px] font-medium text-neutral-500 italic">Tu carrito está esperando por flores hermosas.</p>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-8 border-t border-f-outline-variant bg-neutral-50 space-y-6">
                
                {/* Coupon Input */}
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Código de descuento" 
                      value={couponCode}
                      onChange={(e) => {
                        setCouponCode(e.target.value);
                        setCouponError("");
                      }}
                      disabled={isCouponApplied}
                      className={`w-full bg-transparent border-b py-2 text-[13px] text-neutral-900 placeholder:text-neutral-400 outline-none transition-colors disabled:opacity-50 ${couponError ? 'border-red-500' : 'border-f-outline-variant focus:border-black'}`}
                    />
                    <button 
                      onClick={handleApplyCoupon}
                      disabled={isCouponApplied || couponCode.trim() === ""}
                      className="px-6 py-2 bg-neutral-200 text-black text-[11px] font-bold uppercase tracking-[1px] hover:bg-neutral-300 transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isCouponApplied ? "Aplicado" : "Aplicar"}
                    </button>
                  </div>
                  {couponError && (
                    <p className="text-[10px] text-red-500 font-bold uppercase tracking-[1px]">{couponError}</p>
                  )}
                </div>

                <div className="space-y-2 border-b border-f-outline-variant pb-6">
                  <div className="flex justify-between items-end">
                    <span className="text-[11px] font-bold uppercase tracking-[2px] text-neutral-500">Subtotal Estimado</span>
                    <span className="text-xl font-serif text-neutral-500">{formatCLP(subtotal)}</span>
                  </div>
                  {isCouponApplied && discountInfo && (
                    <div className="flex justify-between items-end text-[#4A7D59]">
                      <span className="text-[11px] font-bold uppercase tracking-[2px]">Descuento ({discountInfo.type === 'percentage' ? `${discountInfo.value}%` : 'Monto Fijo'})</span>
                      <span className="text-lg font-serif">-{formatCLP(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-end pt-2">
                    <span className="text-[11px] font-bold uppercase tracking-[2px] text-black">Total</span>
                    <span className="text-2xl font-serif text-black">{formatCLP(total)}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <button 
                    onClick={() => {
                        onCheckout();
                        onClose();
                    }}
                    className="w-full bg-[#238D1F] text-white py-6 text-[11px] font-bold uppercase tracking-[3px] transition-all hover:brightness-110 shadow-xl"
                  >
                    Finalizar Compra
                  </button>
                  <button 
                    onClick={onClose}
                    className="w-full py-4 text-[11px] font-bold uppercase tracking-[1px] text-neutral-500 hover:text-black transition-colors"
                  >
                    Continuar Comprando
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, CreditCard, Wallet, Plus, Check, Eye, EyeOff } from "lucide-react";
import { Product, UPSELL_PRODUCTS } from "../constants";
import { useState, useEffect } from "react";
import { formatCLP } from "../lib/format";
import { supabase } from "../lib/supabase";

interface CheckoutPageProps {
  cart: Product[];
  onComplete: () => void;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  isLoggedIn: boolean;
  customerEmail: string;
}

enum CheckoutStep {
  SENDER = 1,
  RECIPIENT = 2,
  UPSELL = 3,
  PAYMENT = 4
}

export default function CheckoutPage({ cart, onComplete, onBack, onAddToCart, isLoggedIn, customerEmail }: CheckoutPageProps) {
  const [step, setStep] = useState<CheckoutStep>(CheckoutStep.SENDER);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderLastName, setSenderLastName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [discountInfo, setDiscountInfo] = useState<any>(null);
  const [couponError, setCouponError] = useState("");

  useEffect(() => {
    if (isLoggedIn) {
      setSenderEmail(customerEmail);
      // Fetch profile data to fill name and phone
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          const fullName = session.user.user_metadata?.full_name || "";
          const [first, ...last] = fullName.split(' ');
          setSenderName(first || "");
          setSenderLastName(last.join(' ') || "");
          setSenderPhone(session.user.user_metadata?.phone || "");
        }
      });
    }
  }, [isLoggedIn, customerEmail]);
  
  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const shipping = 4500;
  
  const discount = discountInfo 
    ? (discountInfo.discount_type === 'percentage' 
        ? Math.round(subtotal * (Number(discountInfo.discount_value) / 100))
        : Number(discountInfo.discount_value))
    : 0;

  const total = subtotal + shipping - discount;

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

        const now = new Date();
        if (data.expires_at && new Date(data.expires_at) < now) {
          setCouponError("Código expirado");
          return;
        }

        if (data.usage_limit && data.times_used >= data.usage_limit) {
          setCouponError("Límite alcanzado");
          return;
        }

        setDiscountInfo(data);
        setIsCouponApplied(true);
      } catch (err) {
        setCouponError("Error al validar");
      }
    }
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const handleSenderSubmit = async () => {
    if (isAnonymous || isLoggedIn) {
      nextStep();
      return;
    }

    if (password && senderEmail) {
      setLoading(true);
      try {
        const { data: authData, error } = await supabase.auth.signUp({
          email: senderEmail,
          password: password,
          options: {
            data: {
              full_name: `${senderName} ${senderLastName}`,
              phone: senderPhone
            }
          }
        });
        
        if (error) throw error;

        // Create customer record in public schema
        if (authData.user) {
          await supabase.from('customers').upsert({
            id: authData.user.id,
            email: senderEmail,
            first_name: senderName,
            last_name: senderLastName,
            phone: senderPhone
          });
        }

        nextStep();
      } catch (err: any) {
        console.error("Error creating account:", err.message);
        nextStep();
      } finally {
        setLoading(false);
      }
    } else {
      nextStep();
    }
  };

  return (
    <motion.main 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="pt-24 pb-20 px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Checkout Form */}
        <div className="lg:col-span-7 space-y-12">
          {/* Header */}
          <div className="flex justify-between items-end border-b border-f-outline-variant pb-8">
            <div className="space-y-2">
              <h1 className="text-4xl font-serif tracking-tight text-neutral-900">Caja</h1>
              <div className="flex items-center gap-4 text-[12px] uppercase font-bold tracking-[2px] text-neutral-800">
                <span className={step === CheckoutStep.SENDER ? "text-black" : ""}>01 Emisor</span>
                <span>/</span>
                <span className={step === CheckoutStep.RECIPIENT ? "text-black" : ""}>02 Receptor</span>
                <span>/</span>
                <span className={step === CheckoutStep.UPSELL ? "text-black" : ""}>03 Detalles</span>
                <span>/</span>
                <span className={step === CheckoutStep.PAYMENT ? "text-black" : ""}>04 Pago</span>
              </div>
            </div>
            <button 
              onClick={step === CheckoutStep.SENDER ? onBack : prevStep}
              className="text-[15px] font-sans uppercase tracking-[1px] text-neutral-700 hover:text-black flex items-center gap-2 transition-colors"
            >
              <ArrowLeft size={14} />
              {step === CheckoutStep.SENDER ? "Volver" : "Atrás"}
            </button>
          </div>

          <AnimatePresence mode="wait">
            {step === CheckoutStep.SENDER && (
              <motion.div 
                key="sender"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="space-y-8">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-serif text-neutral-900">Datos de quien envía</h2>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <div 
                        onClick={() => setIsAnonymous(!isAnonymous)}
                        className={`w-10 h-5 rounded-full transition-colors relative ${isAnonymous ? 'bg-black' : 'bg-neutral-200'}`}
                      >
                        <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${isAnonymous ? 'translate-x-5' : ''}`} />
                      </div>
                      <span className="text-[12px] uppercase font-bold tracking-[1px] text-neutral-700 group-hover:text-black transition-colors">
                        Envío anónimo
                      </span>
                    </label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col space-y-3 font-sans">
                      <label className="text-[12px] uppercase tracking-[1px] text-neutral-700 font-bold">Nombre</label>
                        <input 
                          type="text"
                          value={isAnonymous ? "Envío anónimo" : senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          disabled={isAnonymous}
                          placeholder="Ej. Juan"
                          className={`bg-[#f1f5f2] px-4 py-3 text-[14px] rounded-lg outline-none transition-all border border-transparent focus:border-sage-green/30 ${isAnonymous ? 'text-neutral-800 italic opacity-50' : 'text-neutral-900'}`}
                        />
                    </div>
                    <div className="flex flex-col space-y-3 font-sans">
                      <label className="text-[12px] uppercase tracking-[1px] text-neutral-700 font-bold">Apellido</label>
                        <input 
                          type="text"
                          value={isAnonymous ? "" : senderLastName}
                          onChange={(e) => setSenderLastName(e.target.value)}
                          disabled={isAnonymous}
                          placeholder="Ej. Pérez"
                          className={`bg-[#f1f5f2] px-4 py-3 text-[14px] rounded-lg outline-none transition-all border border-transparent focus:border-sage-green/30 ${isAnonymous ? 'text-neutral-800 italic opacity-50' : 'text-neutral-900'}`}
                        />
                    </div>
                    <div className="flex flex-col space-y-3 font-sans md:col-span-2">
                      <label className="text-[12px] uppercase tracking-[1px] text-neutral-700 font-bold">Número de Teléfono</label>
                      <input 
                        type="tel"
                        value={senderPhone}
                        onChange={(e) => setSenderPhone(e.target.value)}
                        placeholder="+56 9 1234 5678"
                        className="bg-[#f1f5f2] px-4 py-3 text-[14px] text-neutral-900 placeholder:text-neutral-400 rounded-lg outline-none transition-all border border-transparent focus:border-sage-green/30"
                      />
                    </div>

                    {!isAnonymous && !isLoggedIn && (
                      <>
                        <div className="md:col-span-2 pt-6 border-t border-neutral-100">
                          <h3 className="text-sm font-serif text-neutral-900 mb-2">Crear Cuenta</h3>
                          <p className="text-[11px] text-neutral-500 italic mb-6">Ingresa un correo y contraseña para gestionar tus pedidos y ver tu historial.</p>
                        </div>
                        <div className="flex flex-col space-y-3 font-sans">
                          <label className="text-[12px] uppercase tracking-[1px] text-neutral-700 font-bold">Correo Electrónico</label>
                          <input 
                            type="email"
                            value={senderEmail}
                            onChange={(e) => setSenderEmail(e.target.value)}
                            placeholder="juan@ejemplo.com"
                            className="bg-[#f1f5f2] px-4 py-3 text-[14px] text-neutral-900 placeholder:text-neutral-400 rounded-lg outline-none transition-all border border-transparent focus:border-sage-green/30"
                          />
                        </div>
                        <div className="flex flex-col space-y-3 font-sans">
                          <label className="text-[12px] uppercase tracking-[1px] text-neutral-700 font-bold">Contraseña</label>
                          <div className="relative">
                            <input 
                              type={showPassword ? "text" : "password"}
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="Mínimo 6 caracteres"
                              className="w-full bg-[#f1f5f2] px-4 py-3 text-[14px] text-neutral-900 placeholder:text-neutral-400 rounded-lg outline-none transition-all border border-transparent focus:border-sage-green/30"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-sage-green transition-colors cursor-pointer"
                            >
                              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                <button 
                  onClick={handleSenderSubmit}
                  disabled={loading}
                  className="w-full md:w-auto px-12 py-4 bg-[#238D1F] text-white text-[15px] uppercase tracking-[2px] font-bold hover:brightness-110 transition-all rounded-lg disabled:opacity-50"
                >
                  {loading ? "Creando cuenta..." : "Continuar al Receptor"}
                </button>
              </motion.div>
            )}

            {step === CheckoutStep.RECIPIENT && (
              <motion.div 
                key="recipient"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="space-y-8">
                  <h2 className="text-2xl font-serif text-neutral-900">Datos de quien recibe</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { label: "Nombre del Receptor", placeholder: "Ej. María García" },
                      { label: "Teléfono de Contacto", placeholder: "+34 600 000 000", type: "tel" },
                      { label: "Dirección de Entrega", placeholder: "Calle Principal 123", full: true },
                      { label: "Ciudad", placeholder: "Barcelona" },
                      { label: "Código Postal", placeholder: "08001" },
                    ].map((field) => (
                      <div key={field.label} className={`flex flex-col space-y-3 font-sans ${field.full ? 'md:col-span-2' : ''}`}>
                        <label className="text-[12px] uppercase tracking-[1px] text-neutral-700 font-bold">{field.label}</label>
                        <input 
                          type={field.type || 'text'}
                          placeholder={field.placeholder}
                          className="bg-[#f1f5f2] px-4 py-3 text-[14px] text-neutral-900 placeholder:text-neutral-400 rounded-lg outline-none transition-all border border-transparent focus:border-sage-green/30"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={nextStep}
                  className="w-full md:w-auto px-12 py-4 bg-[#238D1F] text-white text-[15px] uppercase tracking-[2px] font-bold hover:brightness-110 transition-all rounded-lg"
                >
                  Continuar a Complementos
                </button>
              </motion.div>
            )}

            {step === CheckoutStep.UPSELL && (
              <motion.div 
                key="upsell"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="space-y-8">
                  <div className="space-y-2">
                    <h2 className="text-2xl font-serif text-neutral-900">Completa tu Regalo</h2>
                    <p className="text-[15px] text-neutral-700 font-sans">Agrega un toque especial con nuestros complementos seleccionados.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {UPSELL_PRODUCTS.map((item) => {
                      const isInCart = cart.some(p => p.id === item.id);
                      return (
                        <div key={item.id} className="group border border-f-outline-variant p-4 rounded-xl space-y-4 hover:border-black transition-colors bg-white">
                          <div className="aspect-square rounded-lg overflow-hidden bg-f-secondary">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          </div>
                          <div className="space-y-1">
                            <h3 className="text-[15px] font-bold text-neutral-900 uppercase tracking-[0.5px] truncate">{item.name}</h3>
                            <p className="text-[15px] text-neutral-800 font-medium">{formatCLP(item.price)}</p>
                          </div>
                          <button 
                            onClick={() => !isInCart && onAddToCart(item)}
                            className={`w-full py-2 rounded-lg flex items-center justify-center gap-2 text-[15px] font-bold uppercase tracking-[1px] transition-all ${
                              isInCart 
                              ? "bg-neutral-100 text-[#238D1F] cursor-default border border-[#238D1F]/20" 
                              : "bg-[#238D1F] text-white hover:brightness-110 shadow-sm"
                            }`}
                          >
                            {isInCart ? <Check size={14} /> : <Plus size={14} />}
                            {isInCart ? "Agregado" : "Agregar"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="pt-8 border-t border-f-outline-variant">
                  <button 
                    onClick={nextStep}
                    className="w-full md:w-auto px-12 py-4 bg-[#238D1F] text-white text-[15px] uppercase tracking-[2px] font-bold hover:brightness-110 transition-all rounded-lg shadow-lg"
                  >
                    Ir al Pago Seguro
                  </button>
                </div>
              </motion.div>
            )}

            {step === CheckoutStep.PAYMENT && (
              <motion.div 
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div className="space-y-8">
                  <h2 className="text-2xl font-serif text-neutral-900">Método de Pago</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
                    <div className="p-8 border-2 border-black bg-white flex items-center justify-between rounded-xl relative overflow-hidden">
                      <div className="flex items-center gap-4 text-neutral-900 relative z-10">
                        <CreditCard size={20} />
                        <div className="flex flex-col">
                          <span className="text-[15px] font-bold uppercase tracking-[1px]">Tarjeta de Crédito</span>
                          <span className="text-[15px] text-neutral-700">Pago seguro vía Stripe</span>
                        </div>
                      </div>
                      <Check size={18} className="text-black relative z-10" />
                    </div>
                    <div className="p-8 border border-f-outline-variant opacity-50 bg-neutral-50 flex items-center justify-between rounded-xl cursor-not-allowed">
                      <div className="flex items-center gap-4 text-neutral-800">
                        <Wallet size={20} />
                        <span className="text-[15px] font-bold uppercase tracking-[1px]">Transferencia / Otros</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 pt-12 border-t border-f-outline-variant">
                  <div className="flex items-center gap-3 text-neutral-800">
                    <Check size={14} />
                    <span className="text-[15px] font-sans uppercase tracking-[1px]">Encriptación de 256 bits</span>
                  </div>
                    <button 
                      onClick={onComplete}
                      className="w-full bg-[#238D1F] text-white py-6 text-[15px] font-sans font-bold uppercase tracking-[3px] transition-all hover:brightness-110 shadow-xl rounded-lg"
                    >
                      Finalizar Compra — {formatCLP(total)}
                    </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sidebar Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 sm:top-32 p-8 md:p-10 space-y-12 bg-[#e8efe5] rounded-2xl border border-f-outline-variant">
            <h3 className="text-lg font-serif border-b border-f-outline-variant pb-6 uppercase tracking-[1px] text-neutral-900">Tu Pedido</h3>
            
            <div className="space-y-10 max-h-[400px] overflow-y-auto pr-4 no-scrollbar">
              {cart.length > 0 ? (
                cart.map(item => (
                  <div key={`${item.id}-${Math.random()}`} className="flex gap-6 items-start font-sans">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-f-surface-container-high flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[15px] font-bold text-black leading-tight uppercase tracking-[0.5px]">{item.name}</h4>
                      <p className="text-[15px] text-neutral-700 uppercase tracking-[1px] mt-1">{item.category}</p>
                      <p className="text-[15px] mt-2 text-neutral-900 font-bold">{formatCLP(item.price)}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-[15px] font-sans text-neutral-700 py-8 text-center italic">El carrito está vacío.</div>
              )}
            </div>

            <div className="pt-8 border-t border-f-outline-variant space-y-5 font-sans">
              {/* Coupon Input */}
              <div className="space-y-2 mb-8">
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
                    className={`w-full bg-[#f1f5f2] px-4 py-2 text-[15px] text-neutral-900 placeholder:text-neutral-500 rounded-lg outline-none transition-all border disabled:opacity-50 ${couponError ? 'border-red-500' : 'border-transparent focus:border-sage-green/30'}`}
                  />
                  <button 
                    onClick={handleApplyCoupon}
                    disabled={isCouponApplied || couponCode.trim() === ""}
                    className="px-6 py-2 bg-neutral-200 text-black text-[15px] font-bold uppercase tracking-[1px] hover:bg-neutral-300 transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isCouponApplied ? "Aplicado" : "Aplicar"}
                  </button>
                </div>
                {couponError && (
                  <p className="text-[12px] text-red-500 font-bold px-1 uppercase tracking-[1px]">{couponError}</p>
                )}
              </div>

                <div className="flex justify-between text-[15px] text-neutral-700">
                  <span>Subtotal</span>
                  <span className="text-neutral-900 font-bold">{formatCLP(subtotal)}</span>
                </div>
              {isCouponApplied && discountInfo && (
                  <div className="flex justify-between text-[15px] text-[#4A7D59]">
                    <span>Descuento ({discountInfo.discount_type === 'percentage' ? `${discountInfo.discount_value}%` : 'Fijo'})</span>
                    <span className="font-bold">-{formatCLP(discount)}</span>
                  </div>
              )}
                <div className="flex justify-between text-[15px] text-neutral-700">
                  <span>Logística Express</span>
                  <span className="text-neutral-900 font-bold">{formatCLP(shipping)}</span>
                </div>
                <div className="flex justify-between font-bold text-black pt-6 border-t border-neutral-200">
                  <span className="uppercase text-[15px] tracking-[2px]">Total Final</span>
                  <span className="text-xl font-serif text-black">{formatCLP(total)}</span>
                </div>
            </div>
          </div>
        </aside>
      </div>
    </motion.main>
  );
}

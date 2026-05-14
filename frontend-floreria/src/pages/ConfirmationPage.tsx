import { motion } from "motion/react";
import { Check, Flower2, Truck, Home, MapPin, MessageSquare } from "lucide-react";
import { Product } from "../constants";
import { formatCLP, formatDate } from "../lib/format";

interface ConfirmationPageProps {
  cart: Product[];
}

export default function ConfirmationPage({ cart }: ConfirmationPageProps) {
  const subtotal = cart.reduce((acc, item) => acc + item.price, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <motion.main 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="pt-24 pb-20 px-6 md:px-12 max-w-7xl mx-auto"
    >
      <header className="mb-20">
        <div className="text-[12px] font-sans uppercase tracking-[2px] text-primary mb-3 font-bold">Pedido Confirmado / #FL-{Math.floor(Math.random() * 90000) + 10000}</div>
        <h1 className="text-5xl md:text-6xl font-serif tracking-tight text-neutral-900 mb-8 italic">¡Gracias por confiar en nosotros!</h1>
        <p className="text-[16px] font-sans text-neutral-700 max-w-2xl leading-[1.8]">
          Tu pedido ha sido recibido y estamos comenzando a preparar tu arreglo con la dedicación que merece. 
          Recibirás una notificación cuando tus flores estén en camino a su destino.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-8 space-y-12">
          {/* Status Card */}
          <div className="bg-[#f8f9f8] p-10 rounded-2xl border border-sage-green/10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
              <div className="font-sans">
                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-[2px] mb-2">Estado del Pedido</p>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-sage-green animate-pulse" />
                  <p className="text-2xl font-medium text-black font-serif">Preparando Arreglo</p>
                </div>
              </div>
              <div className="md:text-right font-sans">
                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-[2px] mb-2">Fecha Estimada</p>
                <p className="text-2xl font-medium text-black font-serif capitalize">{formatDate(new Date())}</p>
              </div>
            </div>

            {/* Steps */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-sans pt-8 border-t border-sage-green/10">
              {[
                { label: 'Recibido', active: true },
                { label: 'Preparación', active: true },
                { label: 'En camino', active: false },
                { label: 'Entregado', active: false }
              ].map((step, idx) => (
                <div key={idx} className="space-y-2">
                  <div className={`h-1 rounded-full ${step.active ? 'bg-sage-green' : 'bg-neutral-200'}`} />
                  <p className={`text-[10px] font-bold uppercase tracking-[1px] ${step.active ? 'text-sage-green' : 'text-neutral-400'}`}>
                    {step.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="p-10 border border-f-outline-variant rounded-2xl space-y-6">
            <h3 className="text-xl font-serif text-neutral-900 italic">¿Tienes alguna duda o instrucción especial?</h3>
            <p className="text-[15px] text-neutral-600 font-sans leading-relaxed">
              Nuestro equipo de atención al cliente está disponible para ayudarte con cualquier detalle de tu entrega 
              o para añadir una nota personalizada de último minuto.
            </p>
            {(() => {
              const totalAmount = cart.reduce((acc, item) => acc + item.price, 0);
              const message = `*NUEVO PEDIDO - FLORERÍA LOS PABLOS*\n\n*Detalles de la compra:*\n${cart.map(item => `- ${item.name}: ${formatCLP(item.price)}`).join('\n')}\n\n*Total pagado:* ${formatCLP(totalAmount)}\n\nHola, me gustaría consultar sobre el estado de mi pedido mencionado arriba.`;
              const encodedMessage = encodeURIComponent(message);
              
              return (
                <a 
                  href={`https://wa.me/56975293178?text=${encodedMessage}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full text-[14px] font-bold uppercase tracking-[2px] hover:shadow-xl transition-all hover:scale-[1.02]"
                >
                  <MessageSquare size={18} />
                  Contactar por WhatsApp
                </a>
              );
            })()}
          </div>
        </div>

        {/* Summary Sidebar */}
        <aside className="lg:col-span-4">
          <div className="bg-neutral-50 p-8 md:p-10 rounded-2xl border border-f-outline-variant sticky top-32 space-y-10">
            <h3 className="text-[12px] font-bold uppercase tracking-[2px] text-neutral-900 border-b border-f-outline-variant pb-6">
              Resumen de Compra
            </h3>
            
            <div className="space-y-6">
              {cart.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-white border border-f-outline-variant flex-shrink-0">
                    <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] font-bold text-neutral-900 uppercase tracking-[0.5px]">{item.name}</p>
                    <p className="text-[14px] text-neutral-900 font-serif">{formatCLP(item.price)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-f-outline-variant">
              <div className="flex justify-between items-end">
                <span className="text-[12px] font-bold uppercase tracking-[1px] text-neutral-500">Total Pagado</span>
                <span className="text-3xl font-serif text-black italic">{formatCLP(cart.reduce((acc, item) => acc + item.price, 0))}</span>
              </div>
            </div>

            <div className="pt-6">
              <button 
                onClick={() => window.location.href = '/'}
                className="w-full py-4 border border-black text-black text-[12px] font-bold uppercase tracking-[2px] hover:bg-black hover:text-white transition-all rounded-full"
              >
                Volver a la tienda
              </button>
            </div>
          </div>
        </aside>
      </div>
    </motion.main>
  );
}

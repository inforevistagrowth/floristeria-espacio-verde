import { TrendingUp, ArrowRight, Flower2 } from 'lucide-react';
import { motion } from 'motion/react';

interface RevenueCardProps {
  amount: string;
  ordersCount: string;
}

export function RevenueCard({ amount, ordersCount }: RevenueCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="col-span-8 bg-surface-container-low rounded-3xl p-8 flex flex-col justify-between ambient-card relative overflow-hidden"
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[10px] text-on-secondary-container font-bold uppercase tracking-[0.15em] mb-2">Ingresos de Hoy</p>
          <p className="text-5xl font-serif text-primary">{amount}</p>
        </div>
        <div className="text-sage-green p-2 bg-white/50 rounded-full">
          <TrendingUp size={32} strokeWidth={1.5} />
        </div>
      </div>
      
      <div className="mt-8 flex gap-4 items-center">
        <div className="flex -space-x-3">
          {[1,2,3].map(i => (
            <div key={i} className="w-10 h-10 rounded-full border-2 border-surface-container-low bg-surface-container-high overflow-hidden shadow-sm">
                <img 
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    alt="User"
                    className="w-full h-full object-cover"
                />
            </div>
          ))}
        </div>
        <p className="text-xs text-on-surface-variant font-medium">{ordersCount} pedidos desde el amanecer</p>
      </div>
    </motion.div>
  );
}

interface PendingCardProps {
  count: number;
}

export function PendingCard({ count }: PendingCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="col-span-4 bg-secondary-container rounded-3xl p-8 flex flex-col justify-between ambient-card relative overflow-hidden group"
    >
      <div className="relative z-10">
        <p className="text-[10px] text-on-secondary-container font-bold uppercase tracking-[0.15em] mb-2">Pedidos Pendientes</p>
        <p className="text-5xl font-serif text-primary tracking-tight">{count}</p>
      </div>
      
      <div className="relative z-10 mt-8">
        <a href="#" className="text-sm font-bold text-primary flex items-center gap-1 hover:gap-3 transition-all duration-300">
          Ver Cola <ArrowRight size={18} />
        </a>
      </div>
      
      {/* Decorative floral background icon */}
      <div className="absolute -right-12 -bottom-12 opacity-5 text-primary group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-700">
        <Flower2 size={240} />
      </div>
    </motion.div>
  );
}

import { 
  LayoutDashboard, 
  Flower2, 
  Users, 
  HelpCircle, 
  LogOut,
  Plus,
  Ticket,
  Layers
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onNewCollection: () => void;
}

export default function Sidebar({ currentView, onViewChange, onNewCollection }: SidebarProps) {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Flower2, label: 'Pedidos' },
    { icon: Flower2, label: 'Productos' },
    { icon: Layers, label: 'Categorías' },
    { icon: Ticket, label: 'Códigos Promo' },
    { icon: Users, label: 'Clientes' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-surface-container-low flex flex-col p-6 gap-2 border-r border-outline-variant/30 z-50">
      <div className="mb-10 px-1 h-16 flex items-center">
        <img 
          src="/logo.png" 
          alt="Florería Los Pablos" 
          className="h-full object-contain cursor-pointer"
          onClick={() => onViewChange('Dashboard')}
        />
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => onViewChange(item.label)}
            className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-300 hover:translate-y-[-2px] cursor-pointer w-full text-left ${
              currentView === item.label 
                ? 'bg-secondary-container text-primary font-bold shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <item.icon size={20} strokeWidth={currentView === item.label ? 2.5 : 2} />
            <span className="text-sm tracking-wide">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-1 border-t border-outline-variant/20 pt-6">
        <button 
          onClick={onNewCollection}
          className="w-full bg-primary text-on-primary py-3 px-6 rounded-full text-sm font-semibold hover:translate-y-[-2px] transition-transform duration-200 mb-4 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
        >
          <Plus size={16} />
          Nueva Colección
        </button>
        
        <button onClick={() => onViewChange('Help')} className="flex items-center gap-3 px-3 py-3 text-on-surface-variant hover:bg-surface-container rounded-lg transition-all cursor-pointer w-full text-left">
          <HelpCircle size={20} />
          <span className="text-sm">Centro de Ayuda</span>
        </button>
        
        <button onClick={() => onViewChange('Logout')} className="flex items-center gap-3 px-3 py-3 text-on-surface-variant hover:bg-surface-container rounded-lg transition-all cursor-pointer w-full text-left">
          <LogOut size={20} />
          <span className="text-sm">Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
}

import { Bell, Settings } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export default function Header({ currentView, onViewChange }: HeaderProps) {
  const tabs = ['Pedidos', 'Colecciones', 'Marketing'];
  
  return (
    <header className="sticky top-0 z-40 bg-surface-bright/80 glass-nav flex justify-between items-center w-full px-16 h-20">
      <div className="flex items-center gap-10">
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onViewChange(tab)}
              className={`text-sm tracking-tight transition-all duration-200 cursor-pointer ${
                currentView === tab 
                  ? 'font-bold text-primary border-b border-primary pb-1 translate-y-[-2px]' 
                  : 'font-semibold text-on-surface-variant hover:text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
          <Bell size={20} />
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
          <Settings size={20} />
        </button>
        <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-high border border-outline-variant/30 cursor-pointer hover:opacity-80 transition-opacity">
          <img 
            alt="Profile" 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}

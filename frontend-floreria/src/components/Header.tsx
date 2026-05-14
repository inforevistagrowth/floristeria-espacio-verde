import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, User, Search, X, Menu } from "lucide-react";
import { useState, useMemo } from "react";
import { Product } from "../constants";
import { formatCLP } from "../lib/format";

interface HeaderProps {
  onNavigate: (page: string) => void;
  activePage: string;
  onOpenCart: () => void;
  onOpenAuth: () => void;
  cartCount: number;
  onProductClick: (product: Product) => void;
  products: Product[];
}

export default function Header({ onNavigate, activePage, onOpenCart, onOpenAuth, cartCount, onProductClick, products }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return products.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery, products]);

  const handleResultClick = (product: Product) => {
    onProductClick(product);
    setSearchQuery("");
    setIsSearchFocused(false);
  };

  const navItems = [
    { label: 'Colecciones', page: 'COLLECTIONS' },
    { label: 'Nosotros', page: 'HOME' }
  ];

  const handleMobileNavigate = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-f-outline-variant/30">
        <div className="flex justify-between items-center px-6 md:px-12 py-2 max-w-7xl mx-auto w-full gap-8">
          {/* Left: Menu & Logo */}
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 hover:bg-neutral-100 rounded-full transition-colors"
            >
              <Menu size={20} />
            </button>

            <div 
              className="cursor-pointer flex-shrink-0 h-14 flex items-center"
              onClick={() => onNavigate('HOME')}
            >
              <img 
                src="/logo.png" 
                alt="Florería Los Pablos" 
                className="h-full object-contain"
              />
            </div>
            
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => onNavigate(item.page)}
                  className={`text-[11px] font-sans font-bold uppercase tracking-[2px] transition-colors hover:text-neutral-500 whitespace-nowrap ${
                    activePage === item.page
                      ? 'text-black underline underline-offset-8 decoration-1' 
                      : 'text-neutral-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center: Real-time Search */}
          <div className="flex-grow max-w-md relative hidden md:block">
            <div className={`flex items-center bg-neutral-100/50 rounded-2xl px-4 py-2.5 transition-all border ${isSearchFocused ? 'border-black bg-white ring-4 ring-neutral-100' : 'border-transparent'}`}>
              <Search size={16} className="text-neutral-400" />
              <input 
                type="text" 
                placeholder="Encontrar el regalo perfecto"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                className="w-full bg-transparent border-none outline-none px-3 text-[13px] font-sans text-neutral-900"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="text-neutral-400 hover:text-black transition-colors">
                  <X size={14} />
                </button>
              )}
            </div>

            <AnimatePresence>
              {isSearchFocused && searchQuery.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 right-0 mt-4 bg-white border border-f-outline-variant shadow-2xl rounded-2xl overflow-hidden z-[60]"
                >
                  {searchResults.length > 0 ? (
                    <div className="p-4 space-y-3">
                      <p className="text-[10px] uppercase font-bold tracking-[1.5px] text-neutral-400 px-2">Resultados en la colección</p>
                      {searchResults.map(product => (
                        <button 
                          key={product.id}
                          onClick={() => handleResultClick(product)}
                          className="w-full flex items-center gap-4 p-2 hover:bg-neutral-50 rounded-xl transition-all group text-left"
                        >
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-neutral-100 flex-shrink-0">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[13px] font-bold text-black uppercase tracking-[0.5px] truncate">{product.name}</h4>
                            <p className="text-[11px] text-neutral-400 uppercase tracking-[1px]">{product.category}</p>
                          </div>
                          <p className="text-[13px] font-bold text-black flex-shrink-0">{formatCLP(product.price)}</p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="p-10 text-center space-y-2">
                      <p className="text-[13px] font-serif italic text-neutral-400">Sin rastro botánico...</p>
                      <p className="text-[11px] uppercase tracking-[1px] font-bold text-neutral-300">Intenta con otro término</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center space-x-4 md:space-x-6 text-neutral-900 flex-shrink-0">
            <button 
              onClick={onOpenCart}
              className="hover:opacity-70 transition-opacity relative p-2"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-black text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={onOpenAuth}
              className="hover:opacity-70 transition-opacity p-2"
            >
              <User size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-screen Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[100] bg-white flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <img src="/logo.png" alt="Logo" className="h-10 object-contain" />
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col space-y-8">
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.1 }}
                  onClick={() => handleMobileNavigate(item.page)}
                  className="text-4xl font-serif text-left hover:text-neutral-500 transition-colors"
                >
                  {item.label}
                </motion.button>
              ))}
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-12 border-t border-f-outline-variant space-y-6"
              >
                <button onClick={() => { onOpenAuth(); setIsMobileMenuOpen(false); }} className="text-sm font-bold uppercase tracking-[2px] block">Mi Cuenta</button>
                <button onClick={() => { onOpenCart(); setIsMobileMenuOpen(false); }} className="text-sm font-bold uppercase tracking-[2px] block">Mi Carrito ({cartCount})</button>
              </motion.div>
            </div>

            <div className="mt-auto pt-12 text-center space-y-4">
              <p className="text-[12px] uppercase tracking-[1px] text-neutral-400 font-bold">Florería Los Pablos</p>
              <p className="text-[11px] text-neutral-400">© 2026 — Santiago, Chile</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { motion, AnimatePresence } from "motion/react";
import { X, Mail, Lock, User, ArrowRight } from "lucide-react";
import { useState } from "react";
import { supabase } from "../lib/supabase";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin?: (email: string) => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            }
          }
        });
        if (error) throw error;
        alert("¡Registro exitoso! Por favor revisa tu correo para verificar tu cuenta.");
      }
      onClose();
    } catch (err: any) {
      setError(err.message === "Invalid login credentials" ? "Credenciales inválidas" : err.message);
    } finally {
      setLoading(false);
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
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[80]"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-lg rounded-[2rem] overflow-hidden shadow-2xl pointer-events-auto flex flex-col md:flex-row min-h-[500px]"
            >
              {/* Left Side (Visual) */}
              <div className="md:w-2/5 md:flex flex-col justify-end p-10 hidden relative overflow-hidden">
                <div className="absolute inset-0">
                    <img 
                      src="/login_bg.png" 
                      alt="Floral background" 
                      className="w-full h-full object-cover"
                    />
                    {/* 50% Black Opacity Overlay */}
                    <div className="absolute inset-0 bg-black/50" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div className="relative z-10 space-y-4">
                    <h3 className="text-white font-serif text-3xl leading-tight">Únete a la Colección</h3>
                    <p className="text-neutral-200 text-[12px] font-sans leading-relaxed tracking-wide uppercase">Acceso exclusivo a floración estacional y preventas.</p>
                </div>
              </div>

              {/* Right Side (Form) */}
              <div className="flex-1 p-10 md:p-14 flex flex-col justify-center relative font-sans">
                <button 
                  onClick={onClose}
                  className="absolute top-8 right-8 p-2 hover:bg-neutral-100 rounded-full transition-colors text-neutral-400 hover:text-black"
                >
                  <X size={20} />
                </button>

                <div className="space-y-10">
                  <div className="space-y-4">
                    <h2 className="text-3xl font-serif text-black">{isLogin ? 'Bienvenido' : 'Registro'}</h2>
                    <p className="text-[13px] text-neutral-500">{isLogin ? 'Ingresa tus credenciales para continuar.' : 'Crea una cuenta para una mejor experiencia.'}</p>
                  </div>

                  <form className="space-y-6" onSubmit={handleSubmit}>
                    {!isLogin && (
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-[1.5px] text-neutral-400">Nombre Completo</label>
                        <div className="relative group">
                          <User size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-neutral-300 group-focus-within:text-black transition-colors" />
                          <input 
                            type="text" 
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full bg-transparent border-b border-neutral-100 py-3 pl-8 text-[14px] outline-none focus:border-black transition-colors" 
                            placeholder="John Doe"
                            required
                          />
                        </div>
                      </div>
                    )}

                    {error && (
                      <div className="bg-red-50 text-red-500 text-[11px] p-3 rounded-lg border border-red-100 font-bold">
                        {error}
                      </div>
                    )}
                    
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-bold tracking-[1.5px] text-neutral-400">Email</label>
                      <div className="relative group">
                        <Mail size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-neutral-300 group-focus-within:text-black transition-colors" />
                        <input 
                          type="email" 
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-transparent border-b border-neutral-100 py-3 pl-8 text-[14px] outline-none focus:border-black transition-colors" 
                          placeholder="tu@email.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] uppercase font-bold tracking-[1.5px] text-neutral-400">Contraseña</label>
                        {isLogin && <button className="text-[10px] uppercase font-bold tracking-[1px] text-neutral-300 hover:text-black">¿Olvidaste?</button>}
                      </div>
                      <div className="relative group">
                        <Lock size={16} className="absolute left-0 top-1/2 -translate-y-1/2 text-neutral-300 group-focus-within:text-black transition-colors" />
                        <input 
                          type="password" 
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full bg-transparent border-b border-neutral-100 py-3 pl-8 text-[14px] outline-none focus:border-black transition-colors" 
                          placeholder="••••••••"
                          required
                        />
                      </div>
                    </div>

                    <div className="pt-6">
                      <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-black text-white py-5 rounded-2xl flex items-center justify-center gap-3 text-[12px] font-bold uppercase tracking-[2px] hover:bg-neutral-800 transition-all shadow-lg group disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loading ? 'Procesando...' : (isLogin ? 'Entrar' : 'Registrarme')}
                        {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                      </button>
                    </div>
                  </form>

                  <div className="text-center pt-4">
                    <button 
                      onClick={() => setIsLogin(!isLogin)}
                      className="text-[12px] text-neutral-400 hover:text-black transition-colors"
                    >
                      {isLogin ? '¿No tienes cuenta? Regístrate gratis' : 'Ya tengo cuenta. Iniciar sesión'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

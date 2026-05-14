export default function Footer() {
  return (
    <footer className="bg-white w-full border-t border-f-outline-variant">
      <div className="flex flex-col items-center py-16 px-12 space-y-10 max-w-7xl mx-auto">
        <div className="h-16 flex items-center justify-center">
          <img 
            src="/logo.png" 
            alt="Espacio Verde Floristería" 
            className="h-full object-contain"
          />
        </div>
        
        <div className="flex flex-wrap justify-center gap-10 text-center font-sans">
          {['Colecciones', 'Sostenibilidad', 'Cuidados', 'Legal'].map((item) => (
            <a 
              key={item}
              href="#" 
              className="text-[12px] font-medium text-neutral-900 hover:text-f-tertiary transition-colors uppercase tracking-[1px]"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="text-[11px] font-sans text-neutral-500 pt-8 border-t border-f-outline-variant w-full text-center uppercase tracking-[0.5px]">
          © 2026 ESPACIO VERDE. TODOS LOS DERECHOS RESERVADOS.
        </div>
      </div>
    </footer>
  );
}

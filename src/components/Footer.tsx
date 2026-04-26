export const Footer = () => {
  return (
    <footer className="py-20 px-6 md:px-12 bg-brand-white border-t border-brand-taupe/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="h-[35px] flex items-center">
            <img 
              src="/logo.svg" 
              alt="SnacQ It Logo" 
              className="h-full w-auto object-contain opacity-80 relative z-10" 
            />
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-grey/30 text-center md:text-left">
            Crafting Luxe Snacking Experiences
          </p>
        </div>
        
        <div className="flex gap-12">
          {['Instagram', 'Facebook', 'LinkedIn'].map(social => (
            <a 
              key={social} 
              href="#" 
              className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-grey/40 hover:text-brand-accent transition-colors underline-offset-8 hover:underline"
            >
              {social}
            </a>
          ))}
        </div>

        <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-brand-grey/20 text-center md:text-right">
          <p>© 2024 SNACQ IT INC. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
};

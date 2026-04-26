import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Scroll lock implementation
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100vh';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, [isOpen]);

  // Close menu on navigation
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/#products' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' }
  ];

  const handleLinkClick = (path: string) => {
    if (path.includes('#')) {
      const id = path.split('#')[1];
      if (location.pathname === '/') {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setIsOpen(false);
        }
      }
    }
  };

  return (
    <>
      <nav className="glass-nav py-4 px-6 md:px-12 flex justify-between items-center z-[100] h-20">
        <Link to="/" className="flex items-center relative z-[10010]">
          <div className="h-[35px] md:h-[45px] flex items-center relative">
            <img 
              src="/logo.svg" 
              alt="SnacQ It Logo" 
              className="h-full w-auto object-contain transition-transform hover:scale-105 relative z-50 block"
            />
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => handleLinkClick(item.path)}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-grey/60 hover:text-brand-grey transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle - Higher Z than overlay */}
        <div className="flex md:hidden items-center relative z-[10001]">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-brand-grey focus:outline-none transition-transform active:scale-90"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X size={32} strokeWidth={1.5} /> : <Menu size={32} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay - TRUE FULL SCREEN SOLID */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-brand-white z-[9999] flex flex-col items-center justify-center pt-24"
          >
            <div className="flex flex-col items-center gap-8 w-full">
              {navLinks.map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  key={item.name}
                  className="w-full text-center"
                >
                  <Link
                    to={item.path}
                    className="text-4xl font-display font-medium text-brand-grey block py-2"
                    onClick={() => handleLinkClick(item.path)}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.5 }}
               className="mt-auto pb-16 flex flex-col items-center gap-6"
            >
              <div className="h-0.5 w-12 bg-brand-taupe/20 mb-2"></div>
              <div className="h-[35px] flex items-center">
                <img 
                  src="/logo.svg" 
                  alt="SnacQ It Logo" 
                  className="h-full w-auto object-contain opacity-40 grayscale" 
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-grey/30">
                Premium Snacking Experience
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

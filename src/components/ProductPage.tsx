import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronLeft, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState(product?.image || '');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      setActiveImage(product.image);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-10">
        <h2 className="text-2xl font-display font-bold mb-4 text-brand-grey opacity-50 uppercase tracking-widest">Product Not Found</h2>
        <button 
          onClick={() => navigate('/')}
          className="text-brand-accent font-bold uppercase tracking-widest text-[10px] border-b border-brand-accent pb-1"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const handleWhatsApp = (productName: string) => {
    const message = `I want to order the ${productName}`;
    const url = `https://wa.me/918287458203?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-20"
    >
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-brand-grey/40 hover:text-brand-grey transition-colors mb-12 uppercase text-[10px] font-bold tracking-[0.2em]"
      >
        <ChevronLeft size={16} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="flex flex-col gap-6">
          <motion.div 
            key={activeImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-square rounded-[40px] overflow-hidden shadow-2xl relative group"
          >
            <img 
              src={activeImage} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
          
          {/* Thumbnails */}
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {[product.image, ...product.gallery.filter(img => img !== product.image)].slice(0, 4).map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img)}
                className={`w-20 md:w-24 aspect-square rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 ${activeImage === img ? 'border-brand-accent opacity-100 scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} alt={`View ${i}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col"
        >
          <span className="text-brand-accent font-semibold text-[10px] uppercase tracking-[0.4em] mb-4">Our Special Reserve</span>
          <h1 className="text-4xl md:text-6xl font-display font-medium text-brand-grey mb-4 tracking-tight">{product.name}</h1>
          <p className="text-2xl md:text-3xl font-light text-brand-grey mb-10">{product.price}</p>
          
          <div className="h-px w-20 bg-brand-taupe mb-12 opacity-30"></div>
          
          <div className="space-y-8 text-brand-grey/70 leading-relaxed mb-12">
            <p className="text-xl italic font-light text-brand-grey/90">{product.description}</p>
            <p className="font-light">{product.fullDescription}</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => handleWhatsApp(product.name)}
              className="flex-1 bg-brand-grey text-brand-cream py-6 rounded-[24px] font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-brand-accent transition-all transform hover:scale-[1.02] shadow-xl"
            >
              <ShoppingBag size={18} /> Order Now
            </button>
          </div>
          
          <div className="mt-20 grid grid-cols-3 gap-8 border-t border-brand-taupe/10 pt-12">
            <div>
              <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-grey/40 mb-3">Process</p>
              <p className="text-sm font-medium">Small Batch Roasted</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-grey/40 mb-3">Origin</p>
              <p className="text-sm font-medium">Sustainable Farms</p>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-grey/40 mb-3">Health</p>
              <p className="text-sm font-medium">Nutrient Dense</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  idx: number;
}

export const ProductCard = ({ product, idx }: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.1 }}
      className="bg-brand-white rounded-3xl overflow-hidden product-card-shadow border border-brand-taupe/10 group flex flex-col"
    >
      <Link to={`/product/${product.id}`} className="block overflow-hidden relative aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-brand-grey/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      </Link>
      
      <div className="p-8 flex flex-col flex-1">
        <div className="mb-4">
          <h3 className="text-lg font-display font-bold text-brand-grey mb-1 group-hover:text-brand-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-brand-grey/50 uppercase tracking-widest font-semibold">{product.price}</p>
        </div>
        
        <p className="text-sm text-brand-grey/60 mb-8 leading-relaxed line-clamp-2">
          {product.description}
        </p>
        
        <Link 
          to={`/product/${product.id}`}
          className="mt-auto w-full border border-brand-taupe py-3 rounded-xl text-center text-xs font-bold uppercase tracking-widest hover:bg-brand-grey hover:text-brand-cream hover:border-brand-grey transition-all"
        >
          View Details
        </Link>
      </div>
    </motion.div>
  );
};

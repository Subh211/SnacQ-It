import { motion } from 'motion/react';
import { Leaf, ShieldCheck, Zap } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../data/products';

export const Home = () => {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section id="home" className="relative md:min-h-[90vh] min-h-[70vh] flex items-center bg-brand-beige/20 pt-24 pb-32">
        <div className="container mx-auto px-6 md:px-12 flex flex-col items-center text-center z-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-brand-accent font-bold tracking-[0.5em] text-[10px] uppercase mb-8"
          >
            Est. 1992
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-8xl font-display font-medium text-brand-grey mb-10 max-w-5xl leading-[1.1] tracking-tight"
          >
            India's Best <br />
            <span className="italic font-light text-brand-accent/60">Go To Snack</span> Company
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-brand-grey/50 max-w-2xl mb-12 font-light leading-relaxed px-4"
          >
            Premium hand-picked cashews, roasted to perfection with exotic global flavors for the conscious snacker.
          </motion.p>
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5, delay: 0.6 }}
             className="w-full flex justify-center px-4"
          >
            <a
              href="#products"
              className="min-w-[200px] sm:min-w-[260px] bg-brand-grey text-brand-white px-8 sm:px-14 py-5 sm:py-6 rounded-full font-bold uppercase tracking-widest text-[10px] sm:text-[11px] hover:bg-brand-accent transition-all transform hover:scale-105 inline-block shadow-2xl text-center"
            >
              Explore Products
            </a>
          </motion.div>
        </div>
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-beige/30 -z-0 blur-3xl rounded-full translate-x-1/4 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-brand-taupe/10 -z-0 blur-[100px] rounded-full -translate-x-1/4 translate-y-1/4" />
      </section>

      {/* Products Section */}
      <section id="products" className="py-32 px-6 md:px-12 bg-brand-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
            <div className="max-w-xl">
              <span className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.3em] block mb-4">The Collection</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-grey">Our Signature Selection</h2>
            </div>
            <p className="text-brand-grey/50 text-sm max-w-xs font-medium leading-relaxed uppercase tracking-wider">
              Handpicked, slow-roasted, and packed with pure elegance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {PRODUCTS.map((product, idx) => (
              <ProductCard key={product.id} product={product} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about-us" className="py-32 px-6 md:px-12 bg-brand-beige/10 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
          <div className="w-full md:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=800&h=800"
                alt="About SnacQ It"
                className="rounded-[40px] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-brand-taupe/20 rounded-full blur-3xl" />
            </motion.div>
          </div>
          <div className="w-full md:w-1/2">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
            >
              <span className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.4em] block mb-6">Our Philosophy</span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-brand-grey mb-10 leading-tight">Crafting Goodness <br />With Intention</h2>
              <div className="space-y-8 text-lg text-brand-grey/70 leading-relaxed font-light">
                <p>
                  At SnacQ It, we believe that snacking shouldn't be a compromise. Born from the desire to create the perfect bite, we've remained true to our roots of using only the highest grade jumbo cashews and boutique spice blends.
                </p>
                <p>
                  We are not just another snack brand; we are a community of taste-makers who value quality over quantity and moments over mindlessness.
                </p>
              </div>
            </motion.div>
            
            <div className="flex gap-12 mt-16 pb-4 overflow-x-auto no-scrollbar">
              {[
                { icon: <Leaf size={24} />, label: "Natural" },
                { icon: <ShieldCheck size={24} />, label: "Quality" },
                { icon: <Zap size={24} />, label: "Artisanal" }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col gap-3 min-w-max">
                  <div className="text-brand-accent">{feature.icon}</div>
                  <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-brand-grey">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

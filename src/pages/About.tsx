import { motion } from 'motion/react';

export const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-brand-white">
      <div className="max-w-4xl mx-auto">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.4em] block mb-6"
        >
          Our Story
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-grey mb-12 tracking-tight"
        >
          About <span className="italic font-light">SnacQ It</span>
        </motion.h1>
        
        <div className="aspect-[16/9] rounded-[40px] overflow-hidden mb-16 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=1200" 
            alt="Artisanal Process" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg text-brand-grey/70 font-light leading-relaxed">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <p className="mb-8">
              Founded in the heart of Southern India, SnacQ It was born from a simple observation: the snacking world was divided between healthy-but-bland and tasty-but-unhealthy. We decided to bridge that gap with unapologetic luxury.
            </p>
            <p>
              Our journey started in a small local artisanal kitchen where we experimented with traditional roasting methods and contemporary global flavors. Today, we source the largest, creamiest jumbo cashews directly from sustainable farmers who share our commitment to quality.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p className="mb-8 font-medium text-brand-grey">
              We believe that every crunch should be an experience. That's why we roast in small, controlled batches using minimal oil and maximum intention.
            </p>
            <p>
              Whether it's the bold kick of our Peri-Peri or the subtle sweetness of Wildflower Honey, every flavor profile is meticulously balanced to complement the natural buttery richness of the cashew. We invitation you to snack with intention and indulge in the luxe performance of SnacQ It.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

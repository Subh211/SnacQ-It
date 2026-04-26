import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-brand-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-20">
          <div className="w-full md:w-1/2">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-brand-accent font-bold text-[10px] uppercase tracking-[0.4em] block mb-6"
            >
              Get in Touch
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-grey mb-12 tracking-tight"
            >
              Contact <span className="italic font-light">Us</span>
            </motion.h1>
            
            <div className="space-y-12">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-brand-beige/30 rounded-2xl text-brand-accent">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-grey/40 mb-2">Call Us</p>
                  <p className="text-xl font-medium text-brand-grey">+91 123 456 7890</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="p-4 bg-brand-beige/30 rounded-2xl text-brand-accent">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-grey/40 mb-2">Email Us</p>
                  <p className="text-xl font-medium text-brand-grey">concierge@snacqit.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="p-4 bg-brand-beige/30 rounded-2xl text-brand-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-grey/40 mb-2">Visit Us</p>
                  <p className="text-xl font-medium text-brand-grey max-w-xs">12th Floor, Premium Towers, Bengaluru, KA 560001, India</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 bg-brand-beige/20 rounded-[40px] p-8 md:p-12">
            <h3 className="text-2xl font-display font-bold text-brand-grey mb-8">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-brand-grey/60">First Name</label>
                  <input type="text" className="w-full bg-white border border-brand-taupe/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-brand-grey/60">Last Name</label>
                  <input type="text" className="w-full bg-white border border-brand-taupe/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent transition-colors" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-grey/60">Email Address</label>
                <input type="email" className="w-full bg-white border border-brand-taupe/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent transition-colors" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-brand-grey/60">Your Message</label>
                <textarea rows={4} className="w-full bg-white border border-brand-taupe/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent transition-colors" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-brand-grey text-brand-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-brand-accent transition-all transform active:scale-95">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

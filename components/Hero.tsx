import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Download, ArrowDown } from 'lucide-react';
import { CONTACT_INFO, WHATSAPP_MESSAGES, STATS } from '../constants';

const Hero: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWhatsapp = () => {
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGES.general)}`, '_blank');
  };

  return (
    <section id="home" className="relative h-screen min-h-[700px] w-full overflow-hidden flex items-center justify-center">
      {/* Background Video/Image Simulation */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105"
          poster="https://images.unsplash.com/photo-1625246333195-f81966563d7b?q=80&w=1920&auto=format&fit=crop"
        >
          {/* Using a stock video that fits the agri theme - container ship / logistics or farm */}
           <source src="https://videos.pexels.com/video-files/2883395/2883395-uhd_2560_1440_24fps.mp4" type="video/mp4" />
           {/* Fallback Image if video fails */}
           <img src="https://images.unsplash.com/photo-1625246333195-f81966563d7b?q=80&w=1920&auto=format&fit=crop" className="w-full h-full object-cover" alt="Agriculture background" />
        </video>
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-gw-green/90 mix-blend-multiply" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full pt-20">
        
        {/* Content - Left Side */}
        <div className="text-white space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight">
              We Don’t Deliver Products. <br />
              <span className="text-gw-gold">We Deliver Progress.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto lg:mx-0 font-light"
          >
            Global partners in Turmeric, Rice, Spices, Fruits & Vegetables – building long-term, growth-driven relationships with importers worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              onClick={handleWhatsapp}
              className="w-full sm:w-auto px-8 py-4 bg-green-600 hover:bg-green-500 text-white rounded-full font-semibold flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-green-900/30"
            >
              <MessageCircle size={20} />
              WhatsApp Export Team
            </button>
            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white text-white hover:text-gw-green rounded-full font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Send Enquiry
            </button>
             <button
              className="w-full sm:w-auto px-6 py-4 text-white/80 hover:text-gw-gold font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <Download size={18} />
              <span>Profile</span>
            </button>
          </motion.div>

           {/* Trust Badges / Stats Mobile */}
            <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1, delay: 0.8 }}
             className="flex flex-wrap justify-center lg:justify-start gap-6 mt-4 lg:hidden"
            >
               {STATS.map((stat, idx) => (
                   <div key={idx} className="flex items-center gap-2 text-white/80">
                        <stat.icon size={16} className="text-gw-gold" />
                        <span className="text-xs font-semibold">{stat.value} {stat.label}</span>
                   </div>
               ))}
            </motion.div>
        </div>

        {/* Floating Stats / Visuals - Right Side (Desktop Only) */}
        <div className="hidden lg:flex justify-end relative">
             <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl max-w-sm"
             >
                <div className="space-y-6">
                    {STATS.map((stat, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                            <div className="p-3 bg-gw-gold/20 rounded-full text-gw-gold">
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <h4 className="text-2xl font-bold text-white">{stat.value}</h4>
                                <p className="text-sm text-gray-300">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
             </motion.div>

             {/* Floating Particles/Icons */}
             <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 text-white/10"
             >
                <Download size={120} />
             </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
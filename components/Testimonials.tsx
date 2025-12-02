import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-gw-green text-white relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-10 bg-grain-pattern"></div>
        
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-gw-gold font-bold tracking-widest uppercase text-sm">Client Success Stories</span>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold mt-2">
            Trusted By Importers Globally
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode='wait'>
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/10 relative"
            >
              <Quote className="absolute top-8 left-8 text-gw-gold/30 rotate-180" size={64} />
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <p className="text-lg md:text-xl italic leading-relaxed text-gray-200 mb-8 font-serif">
                  "{TESTIMONIALS[current].quote}"
                </p>
                
                <div className="mt-4">
                  <h4 className="text-xl font-bold text-white">{TESTIMONIALS[current].name}</h4>
                  <p className="text-gw-gold text-sm font-medium uppercase tracking-wider mt-1">
                    {TESTIMONIALS[current].role}, {TESTIMONIALS[current].company}
                  </p>
                  <div className="flex items-center justify-center gap-2 mt-2 text-xs text-gray-400">
                      <span className="block w-2 h-2 rounded-full bg-gw-gold"></span>
                      {TESTIMONIALS[current].country}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  current === idx ? 'bg-gw-gold w-6' : 'bg-white/30 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
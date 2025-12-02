import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp } from 'lucide-react';
import { STRENGTHS } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden relative">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 bg-grain-pattern pointer-events-none"></div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600&auto=format&fit=crop" 
                alt="Spices" 
                className="rounded-2xl shadow-xl h-64 w-full object-cover transform translate-y-8"
              />
              <img 
                src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=600&auto=format&fit=crop" 
                alt="Farming" 
                className="rounded-2xl shadow-xl h-64 w-full object-cover"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gw-green text-white p-6 rounded-full shadow-2xl border-4 border-white text-center w-32 h-32 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold block">10+</span>
                <span className="text-xs uppercase tracking-wider">Global Markets</span>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="space-y-8"
          >
            <div>
              <span className="text-gw-gold font-bold tracking-widest uppercase text-sm">About GreetWell Group</span>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gw-green mt-2 mb-6">
                We Don’t Deliver Products. <br/> We Deliver Progress.
              </h2>
              <div className="w-20 h-1 bg-gw-gold"></div>
            </div>

            <div className="prose prose-lg text-gray-600">
              <p>
                Based in Maharashtra, India, <span className="font-semibold text-gw-dark">GreetWell Group</span> is a trusted global supplier of premium Turmeric, Basmati & Non-Basmati Rice, Indian Spices, and fresh Fruits & Vegetables.
              </p>
              <p>
                 We don’t believe in one-time business — <span className="font-bold text-gw-green">We believe in partnerships that grow together.</span> From sourcing at the farm level to scientific processing and export-grade packaging, every product we deliver reflects trust, purity, and performance.
              </p>
            </div>

            <div className="bg-gw-cream p-6 rounded-xl border border-stone-200">
               <h3 className="font-serif text-xl font-bold text-gw-dark mb-2 flex items-center gap-2">
                 <TrendingUp size={20} className="text-gw-gold" />
                 Our Vision
               </h3>
               <p className="text-gray-600 italic">
                 "To become the most trusted Indian exporter of agri-commodities — known for delivering quality consistency, transparency, and long-term partnership value."
               </p>
            </div>

            {/* Strengths / Mission Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STRENGTHS.map((s, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="p-2 bg-green-50 rounded-full text-gw-green">
                    <s.icon size={18} />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{s.text}</span>
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
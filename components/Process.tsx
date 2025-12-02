import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  "Sourcing & Quality Check",
  "Cleaning, Sorting & Grading",
  "Processing & Hygiene Assurance",
  "Packaging & Labeling",
  "Compliance & Documentation",
  "Dispatch & Tracking"
];

const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gw-gold font-bold tracking-widest uppercase text-sm">How We Work</span>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gw-green mt-2">
            From Farm to Port
          </h2>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Desktop Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-12 h-12 rounded-full bg-gw-cream border-2 border-gw-gold flex items-center justify-center font-bold text-gw-green mb-4 group-hover:bg-gw-gold group-hover:text-white transition-colors relative z-10 shadow-lg">
                  {index + 1}
                </div>
                <h3 className="text-sm font-bold text-gw-dark group-hover:text-gw-green transition-colors">
                  {step}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
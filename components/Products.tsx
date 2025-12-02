import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../constants';

const Products: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="products" className="py-24 bg-gw-cream">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gw-gold font-bold tracking-widest uppercase text-sm">Our Premium Range</span>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gw-green mt-2 mb-6">
            Export-Grade Commodities
          </h2>
          <p className="text-gray-600">
            Sourced directly from certified farms, processed hygienically, and packaged to international standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              onClick={scrollToContact}
            >
              {/* Image */}
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10" />
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gw-green uppercase tracking-wide">
                  {product.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold text-gw-dark mb-3 group-hover:text-gw-gold transition-colors">
                  {product.title}
                </h3>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center text-gw-green font-semibold text-sm group-hover:translate-x-2 transition-transform">
                  Request Details <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
           <button 
             onClick={scrollToContact}
             className="px-8 py-4 bg-gw-green text-white rounded-full font-semibold hover:bg-green-800 transition-colors shadow-lg hover:shadow-xl"
           >
             Download Full Catalog
           </button>
        </div>
      </div>
    </section>
  );
};

export default Products;
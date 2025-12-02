import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Plus, Minus, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, FAQS, WHATSAPP_MESSAGES } from '../constants';

const Contact: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('success');
    // In real app, send data here
    setTimeout(() => setFormStatus('idle'), 5000);
  };

  const handleWhatsapp = () => {
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGES.general)}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-gw-cream relative">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gw-gold font-bold tracking-widest uppercase text-sm">Get In Touch</span>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gw-green mt-2">
            Start Your Import Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* FAQ Column */}
          <div className="space-y-8">
            <h3 className="text-2xl font-serif font-bold text-gw-dark mb-6">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full flex justify-between items-center p-4 text-left font-semibold text-gw-dark hover:text-gw-green transition-colors"
                  >
                    <span>{faq.question}</span>
                    {openFaq === idx ? <Minus size={18} className="text-gw-gold" /> : <Plus size={18} />}
                  </button>
                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-4 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Direct Contact Info */}
            <div className="mt-12 bg-gw-dark text-white p-8 rounded-2xl shadow-xl">
               <h4 className="text-xl font-bold font-serif mb-6 text-gw-gold">Contact Details</h4>
               <div className="space-y-4">
                   <div className="flex items-start gap-4">
                       <MapPin className="mt-1 text-gw-gold shrink-0" size={20} />
                       <p className="text-sm text-gray-300">
                           {CONTACT_INFO.address.map((line, i) => <span key={i} className="block">{line}</span>)}
                       </p>
                   </div>
                   <div className="flex items-center gap-4">
                       <Phone className="text-gw-gold shrink-0" size={20} />
                       <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-gw-gold transition-colors">{CONTACT_INFO.phone}</a>
                   </div>
                   <div className="flex items-center gap-4">
                       <Mail className="text-gw-gold shrink-0" size={20} />
                       <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-gw-gold transition-colors break-all">{CONTACT_INFO.email}</a>
                   </div>
               </div>
               <button 
                onClick={handleWhatsapp}
                className="mt-8 w-full py-3 bg-green-600 hover:bg-green-500 rounded-lg font-bold transition-colors flex items-center justify-center gap-2"
               >
                   WhatsApp Us Now
               </button>
            </div>
          </div>

          {/* Form Column */}
          <div className="bg-white p-8 lg:p-10 rounded-2xl shadow-xl border border-gray-100">
             <h3 className="text-2xl font-serif font-bold text-gw-dark mb-2">Send Enquiry</h3>
             <p className="text-gray-500 mb-8 text-sm">Fill out the form below and our team will get back to you within 24 hours.</p>
             
             {formStatus === 'success' ? (
                 <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-xl text-center"
                 >
                     <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                         <Send size={32} />
                     </div>
                     <h4 className="text-xl font-bold mb-2">Message Sent!</h4>
                     <p>Thank you for your enquiry. We will contact you shortly.</p>
                 </motion.div>
             ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Full Name</label>
                            <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gw-green focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Company Name</label>
                            <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gw-green focus:border-transparent outline-none transition-all" placeholder="Global Traders Ltd." />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Country</label>
                            <input required type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gw-green focus:border-transparent outline-none transition-all" placeholder="e.g. UAE" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">WhatsApp Number</label>
                            <input required type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gw-green focus:border-transparent outline-none transition-all" placeholder="+1 234 567 890" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Product Interest</label>
                        <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gw-green focus:border-transparent outline-none transition-all bg-white">
                            <option>Turmeric</option>
                            <option>Basmati Rice</option>
                            <option>Spices</option>
                            <option>Fruits & Vegetables</option>
                            <option>Multiple Products</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Message / Requirements</label>
                        <textarea required rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gw-green focus:border-transparent outline-none transition-all" placeholder="Please specify quantity and packaging requirements..."></textarea>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                        <input type="checkbox" id="catalog" className="rounded text-gw-green focus:ring-gw-green" />
                        <label htmlFor="catalog" className="text-sm text-gray-600">I want to receive product catalog & pricing details.</label>
                    </div>

                    <button type="submit" className="w-full py-4 bg-gw-green text-white font-bold rounded-lg hover:bg-green-900 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                        Send Enquiry
                    </button>
                </form>
             )}
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper for FAQ animation
import { AnimatePresence } from 'framer-motion';

export default Contact;
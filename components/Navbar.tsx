import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, CONTACT_INFO, WHATSAPP_MESSAGES } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsappClick = () => {
    const url = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGES.general)}`;
    window.open(url, '_blank');
  };

  const handleCallClick = () => {
    window.location.href = `tel:${CONTACT_INFO.phone}`;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="relative z-50 group">
            <div className="flex flex-col">
                <span className={`font-serif text-2xl font-bold tracking-tight transition-colors duration-300 ${isScrolled ? 'text-gw-green' : 'text-white'}`}>
                    GreetWell <span className="text-gw-gold">Group</span>
                </span>
            </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium uppercase tracking-wide transition-colors hover:text-gw-gold ${
                isScrolled ? 'text-gw-dark' : 'text-white/90'
              }`}
            >
              {link.name}
            </a>
          ))}
          
          <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-300/30">
             <button 
                onClick={handleWhatsappClick}
                className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${isScrolled ? 'bg-green-100 text-green-600' : 'bg-white/20 text-white'}`}
                title="WhatsApp Us"
             >
                <MessageCircle size={18} />
             </button>
             <button 
                onClick={handleCallClick}
                className={`p-2 rounded-full transition-all duration-300 hover:scale-110 ${isScrolled ? 'bg-blue-100 text-blue-600' : 'bg-white/20 text-white'}`}
                title="Call Us"
             >
                <Phone size={18} />
             </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden z-50">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-md ${isScrolled ? 'text-gw-dark' : 'text-white'}`}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-40 bg-gw-green flex flex-col items-center justify-center space-y-8"
          >
             {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif text-white hover:text-gw-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
             <div className="flex space-x-6 mt-8">
                <button 
                    onClick={handleWhatsappClick}
                    className="flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-full font-medium"
                >
                    <MessageCircle size={20} />
                    <span>WhatsApp</span>
                </button>
                <button 
                    onClick={handleCallClick}
                    className="flex items-center space-x-2 bg-white text-gw-green px-6 py-3 rounded-full font-medium"
                >
                    <Phone size={20} />
                    <span>Call Now</span>
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;